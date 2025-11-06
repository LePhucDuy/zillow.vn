import { JwtAuthGuard } from '@/modules/auth/guards/jwt-auth.guard';
import {
  BadRequestException,
  Body,
  Controller,
  Post,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { EkybFilesRequestDto } from './dto/request/ekyb-files-request.dto';
import { EkycFilesRequestDto } from './dto/request/ekyc-files-request.dto';
import { EscoVerificationService } from './esco-verification.service';
import { UserEntity } from '../users/entities/user.entity';
import { CurrentUser } from '@/core/decorator/user.decorator';
import { BrokersService } from '../brokers/brokers.service';
import { BrokerType } from '@/shared/enums/broker-type.enum';
import { Status } from '@/shared/enums/status.enum';
import { ZillowVerificationService } from './zillow-verification.service';

@Controller({
  path: 'verification',
  version: '1',
})
@ApiTags('Verification')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
export class VerificationController {
  constructor(
    private readonly zillowVerificationService: ZillowVerificationService,
    private readonly brokersService: BrokersService,
  ) {}

  @Post('ekyc')
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'citizenIdFront', maxCount: 1 },
      { name: 'citizenIdBack', maxCount: 1 },
      { name: 'selfie', maxCount: 1 },
    ]),
  )
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: EkycFilesRequestDto })
  async eKycVerify(
    @CurrentUser() user: UserEntity,
    @UploadedFiles()
    files: EkycFilesRequestDto,
  ) {
    if (!user.ekycStatus || user.ekycStatus === Status.VERIFIED) {
      throw new BadRequestException('Người dùng đã được xác thực');
    }

    if (!files.citizenIdFront || !files.citizenIdBack || !files.selfie) {
      throw new BadRequestException('Thiếu các file cần thiết');
    }

    return this.zillowVerificationService.ekycVerify(
      user,
      files.citizenIdFront[0],
      files.citizenIdBack[0],
      files.selfie[0],
    );
  }

  @Post('ekyb')
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'citizenIdFront', maxCount: 1 },
      { name: 'citizenIdBack', maxCount: 1 },
      { name: 'license', maxCount: 1 },
    ]),
  )
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: EkybFilesRequestDto })
  async eKybVerify(
    @UploadedFiles()
    files: EkybFilesRequestDto,
    @Body() body: { brokerId: number },
    @CurrentUser() user: UserEntity,
  ) {
    const broker = await this.brokersService.findOne({
      where: { id: body.brokerId },
    });

    // if (!broker?.brokerType || broker.brokerType !== BrokerType.ENTERPRISE) {
    //   throw new BadRequestException(
    //     'Chỉ nhà môi giới doanh nghiệp mới xác thực EKYB',
    //   );
    // }

    // if (broker.ekybStatus === Status.VERIFIED) {
    //   throw new BadRequestException('Nhà môi giới đã được xác thực EKYB');
    // }

    if (!files.citizenIdFront || !files.citizenIdBack || !files.license) {
      throw new BadRequestException('Thiếu các file cần thiết');
    }

    const ekybResult = await this.zillowVerificationService.ekybVerify(
      files.license[0],
      files.citizenIdFront[0],
      files.citizenIdBack[0],
      user,
    );

    return ekybResult;
  }
}
