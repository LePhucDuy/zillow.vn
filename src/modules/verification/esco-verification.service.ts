import { HttpService } from '@nestjs/axios';
import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AxiosError } from 'axios';
import { parse } from 'date-fns';
import FormData from 'form-data';
import { catchError, firstValueFrom } from 'rxjs';
import { DataSource, Not } from 'typeorm';
import { OcrIdResponseDto } from './dto/response/ocr-id-response.dto';
import { getOcrIdErrorMessage } from './ocr-error-code';
import { BrokersService } from '../brokers/brokers.service';
import { UsersService } from '../users/users.service';
import { Status } from '@/shared/enums/status.enum';
import { UserEntity } from '../users/entities/user.entity';
import { UpdateUserDto } from '../users/dto/request/update-user.dto';
import { BrokerEntity } from '../brokers/entities/broker.entity';
import { UpdateBrokerDto } from '../brokers/dto/request/update-broker.dto';
import { BrokerType } from '@/shared/enums/broker-type.enum';
import { Gender } from '@/shared/enums/gender.enum';

@Injectable()
export class EscoVerificationService {
  private readonly _apiEndpoint: string;
  private readonly _apiKey: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
    private readonly brokersService: BrokersService,
    private readonly dataSource: DataSource,
    private readonly usersService: UsersService,
  ) {
    const escoApiConfig = this.configService.get<{
      endpoint?: string;
      apiKey?: string;
    }>('escoApi');
    this._apiEndpoint = escoApiConfig?.endpoint ?? '';
    this._apiKey = escoApiConfig?.apiKey ?? '';
  }

  private ocrIdResult(ocrIdData: OcrIdResponseDto) {
    const ocrIdResult: {
      frontValid: boolean;
      frontInvalidMessage: string | null;
      backValid: boolean;
      backInvalidMessage: string | null;
    } = {
      frontValid: true,
      frontInvalidMessage: null,
      backValid: true,
      backInvalidMessage: null,
    };

    if (!ocrIdData.front_valid && ocrIdData.front_invalid_code !== '6') {
      ocrIdResult.frontValid = false;
      ocrIdResult.frontInvalidMessage = getOcrIdErrorMessage(
        ocrIdData.front_invalid_code ?? '',
      );
    }

    if (!ocrIdData.back_valid && ocrIdData.back_invalid_code !== '6') {
      ocrIdResult.backValid = false;
      ocrIdResult.backInvalidMessage = getOcrIdErrorMessage(
        ocrIdData.back_invalid_code ?? '',
      );
    }

    return ocrIdResult;
  }

  async ekybVerify(
    licenseFile: Express.Multer.File,
    citizenIdFront: Express.Multer.File,
    citizenIdBack: Express.Multer.File,
    brokerId?: number,
  ) {
    const formData = new FormData();
    formData.append('hinh1', licenseFile.buffer, {
      filename: licenseFile.originalname,
      contentType: licenseFile.mimetype,
    });
    formData.append('hinh2', citizenIdFront.buffer, {
      filename: citizenIdFront.originalname,
      contentType: citizenIdFront.mimetype,
    });
    formData.append('hinh3', citizenIdBack.buffer, {
      filename: citizenIdBack.originalname,
      contentType: citizenIdBack.mimetype,
    });
    formData.append('key', this._apiKey);

    const response = await firstValueFrom(
      this.httpService.post(`${this._apiEndpoint}/ekyb.htm`, formData).pipe(
        catchError((error: AxiosError) => {
          console.error(error);
          throw new Error(error.message);
        }),
      ),
    );

    const responseData = response.data;

    if (responseData.error == 1) {
      throw new BadRequestException('Không thể xác thực');
    }

    const { data } = responseData;

    if (brokerId) {
      const exists = await this.brokersService.findOne({
        where: {
          id: Not(brokerId),
          taxCode: data.sokhop.mst,
        },
      });

      if (exists) {
        throw new BadRequestException('tax_id_number_exists');
      }
    }

    if (data.sokhop.hoatdong == 1) {
      throw new BadRequestException(data.sokhop.hoatdong_text);
    }

    if (data.sokhop.trungnhau == 1) {
      throw new BadRequestException(data.sokhop.trungnhau_text);
    }

    if (data.sokhop.danhgia == 1) {
      throw new BadRequestException(data.sokhop.danhgia_text);
    }

    if (brokerId !== undefined) {
      await this.brokersService.updateEnterpriseBroker(brokerId, {
        companyName: data.sokhop.dn_name,
        taxCode: data.sokhop.mst,
        address: data.data_gp.data.company_address.value,
        ekybStatus: Status.VERIFIED,
      });
    }

    const ocrIdResult = this.ocrIdResult(data.data_cccd);

    const broker = await this.brokersService.findOne({
      where: { id: brokerId },
    });

    return {
      success: true,
      ocrIdResult,
      broker,
    };
  }

  async ekycVerify(
    user: UserEntity,
    citizenIdFront: Express.Multer.File,
    citizenIdBack: Express.Multer.File,
    selfie: Express.Multer.File,
  ) {
    const formData = new FormData();
    formData.append('hinh1', citizenIdFront.buffer, {
      filename: citizenIdFront.originalname,
      contentType: citizenIdFront.mimetype,
    });
    formData.append('hinh2', citizenIdBack.buffer, {
      filename: citizenIdBack.originalname,
      contentType: citizenIdBack.mimetype,
    });
    formData.append('hinh3', selfie.buffer, {
      filename: selfie.originalname,
      contentType: selfie.mimetype,
    });
    formData.append('key', this._apiKey);

    const response = await firstValueFrom(
      this.httpService.post(`${this._apiEndpoint}/ekyc.htm`, formData).pipe(
        catchError((error: AxiosError) => {
          console.error(error);
          throw new Error(error.message);
        }),
      ),
    );

    const responseData = response.data;
    const ocrData = responseData.data.data;

    if (responseData.error == 1) {
      throw new BadRequestException('Không thể xác thực');
    }

    const isCitizenIdExists = await this.usersService.ensureCitizenIdIsUnique(
      ocrData.person_number,
      user.id,
    );

    if (isCitizenIdExists) {
      throw new BadRequestException('Số CCCD đã được sử dụng.');
    }

    // face matching verify
    const faceMatchingResult = responseData.data.data2.is_matching;

    const ocrIdResult = this.ocrIdResult(ocrData);
    const success = faceMatchingResult;

    if (success) {
      let gender: Gender;

      if (
        ocrData.gender?.toLowerCase() === 'nam' ||
        ocrData.gender?.toLowerCase() === 'male'
      ) {
        gender = Gender.MALE;
      } else if (
        ocrData.gender?.toLowerCase() === 'nữ' ||
        ocrData.gender?.toLowerCase() === 'female'
      ) {
        gender = Gender.FEMALE;
      } else {
        gender = Gender.OTHER;
      }

      await this.usersService.update(user.id, {
        ekycStatus: Status.VERIFIED,
        fullName: ocrData.full_name,
        citizenId: ocrData.person_number,
        dateOfBirth: parse(ocrData.date_of_birth, 'dd/MM/yyyy', new Date()),
        gender,
        citizenIdIssueDate: parse(
          ocrData.date_of_issue,
          'dd/MM/yyyy',
          new Date(),
        ),
        citizenIdIssuePlace: ocrData.issued_at,
      } as UpdateUserDto);
    } else {
      await this.usersService.markStatusAsVerifiedFailed(user.id);
    }

    const foundUser = await this.usersService.findOne({
      where: { id: user.id },
    });
    if (!foundUser) {
      throw new BadRequestException(
        'Không tìm thấy người dùng sau khi xác minh',
      );
    }
    user = foundUser;

    return {
      success,
      faceMatchingResult,
      ocrIdResult,
      user,
    };
  }
}
