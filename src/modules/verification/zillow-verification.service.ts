import { BadRequestException, Injectable } from '@nestjs/common';
import { BrokersService } from '../brokers/brokers.service';
import { UserEntity } from '../users/entities/user.entity';
import { UsersService } from '../users/users.service';
import { EscoVerificationService } from './esco-verification.service';
import { Status } from '@/shared/enums/status.enum';
import { Not } from 'typeorm';
import { Gender } from '@/shared/enums/gender.enum';
import { parse } from 'date-fns';
import { UpdateUserDto } from '../users/dto/request/update-user.dto';
import { BrokerType } from '@/shared/enums/broker-type.enum';
import { BrokerStatus } from '@/shared/enums/broker-status.enum';
import { BrokerDocumentType } from '@/shared/enums/broker-document-type';

@Injectable()
export class ZillowVerificationService {
  constructor(
    private readonly brokersService: BrokersService,
    private readonly usersService: UsersService,
    private readonly escoService: EscoVerificationService,
  ) {}

  async ekybVerify(
    licenseFile: Express.Multer.File,
    citizenIdFront: Express.Multer.File,
    citizenIdBack: Express.Multer.File,
    user: UserEntity,
  ) {
    const result = await this.escoService.ekybVerify(
      licenseFile,
      citizenIdFront,
      citizenIdBack,
    );

    const sokhop = result.data?.sokhop;
    const dataGp = result.data?.data_gp;

    if (!sokhop || !dataGp) {
      throw new BadRequestException('invalid_ekyb_response');
    }

    const broker = await this.brokersService.createEnterPrise(
      user,
      {
        companyName: sokhop.dn_name,
        taxCode: sokhop.mst,
        address: dataGp.data.company_address.value,
        brokerType: BrokerType.ENTERPRISE,
        certificatesMetadata: [
          BrokerDocumentType.BUSINESS_LICENSE,
          BrokerDocumentType.CITIZEN_ID_FRONT,
          BrokerDocumentType.CITIZEN_ID_BACK,
        ],
        ekybStatus: Status.VERIFIED,
        isPublic: true,
      },
      [licenseFile, citizenIdFront, citizenIdBack],
    );

    return {
      success: true,
      broker,
    };
  }

  async ekycVerify(
    user: UserEntity,
    citizenIdFront: Express.Multer.File,
    citizenIdBack: Express.Multer.File,
    selfie: Express.Multer.File,
  ) {
    const result = await this.escoService.ekycVerify(
      citizenIdFront,
      citizenIdBack,
      selfie,
    );
    const data = result.data.data;
    const isCitizenIdExists = await this.usersService.ensureCitizenIdIsUnique(
      data.person_number,
      user.id,
    );

    if (isCitizenIdExists) {
      throw new BadRequestException('Số CCCD đã được sử dụng.');
    }

    if (result.success) {
      let gender: Gender;

      if (
        data.gender?.toLowerCase() === 'nam' ||
        data.gender?.toLowerCase() === 'male'
      ) {
        gender = Gender.MALE;
      } else if (
        data.gender?.toLowerCase() === 'nữ' ||
        data.gender?.toLowerCase() === 'female'
      ) {
        gender = Gender.FEMALE;
      } else {
        gender = Gender.OTHER;
      }

      await this.usersService.update(user.id, {
        ekycStatus: Status.VERIFIED,
        fullName: data.full_name,
        citizenId: data.person_number,
        dateOfBirth: parse(data.date_of_birth, 'dd/MM/yyyy', new Date()),
        gender,
        citizenIdIssueDate: parse(data.date_of_issue, 'dd/MM/yyyy', new Date()),
        citizenIdIssuePlace: data.issued_at,
      } as UpdateUserDto);
      this.usersService.kycSuccess(user.id);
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
      success: true,
      user,
    };
  }
}
