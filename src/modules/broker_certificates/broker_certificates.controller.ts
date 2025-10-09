import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  ParseIntPipe,
} from '@nestjs/common';

import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { BrokerCertificatesService } from './broker_certificates.service';
import { CreateBrokerCertificateDto } from './dto/request/create-broker_certificate.dto';
import { UpdateBrokerCertificateDto } from './dto/request/update-broker_certificate.dto';
@Controller({
  path: 'brokers-certificates',
  version: '1',
})
@ApiTags('Broker_Certificates')
@ApiBearerAuth()
export class BrokerCertificatesController {
  constructor(private readonly service: BrokerCertificatesService) {}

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
