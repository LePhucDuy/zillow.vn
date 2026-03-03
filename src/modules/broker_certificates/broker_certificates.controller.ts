import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';

import { CurrentUser } from '@/core/decorator/user.decorator';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { MinioClientService } from '../minio-client/minio-client.service';
import { UserEntity } from '../users/entities/user.entity';
import { BrokerCertificatesService } from './broker_certificates.service';
import { CreateBrokerCertificateDto } from './dto/request/create-broker_certificate.dto';
import { UpdateBrokerCertificateDto } from './dto/request/update-broker_certificate.dto';
import { BrokerCertificate } from './entities/broker_certificate.entity';
@Controller({
  path: 'brokers-certificates',
  version: '1',
})
@ApiTags('Broker_Certificates')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
export class BrokerCertificatesController {
  constructor(
    private readonly minioClientService: MinioClientService,
    private readonly service: BrokerCertificatesService,
  ) {}

  @Get('current-user')
  async findByCurrentUser(@CurrentUser() user: UserEntity) {
    const response = await this.service.findByUserId(user.id);
    // let result: BrokerCertificate[] = [];

    // if (response.length) {
    //   result = (await Promise.all(
    //     response.map(async (item) => ({
    //       ...item,
    //       url: await this.minioClientService.getPresignedUrl(item.url),
    //     })),
    //   )) as BrokerCertificate[];
    // }

    // return result;
    return response;
  }

  @Post(':brokerId')
  async create(
    @Param('brokerId', ParseIntPipe) brokerId: number,
    @Body() dto: CreateBrokerCertificateDto,
  ) {
    return this.service.create(brokerId, dto);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBrokerCertificateDto,
  ) {
    return this.service.update(id, dto);
  }
}
