import {
  Controller,
  Get,
  Param,
  Delete,
  Query,
  ParseIntPipe,
} from '@nestjs/common';

import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { PaginationQueryDto } from '@/modules/shared/dto/pagination-query.dto';
import { BrokerCertificatesService } from './broker_certificates.service';
import { Roles } from '../shared/constant/meta-data';
import { UserRole } from '@/shared/enums/user.enum';

@Controller({
  path: 'admin/brokers-certificates',
  version: '1',
})
@ApiTags('[ADMIN] Broker Certificates')
@ApiBearerAuth()
@Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.MODERATOR)
export class BrokerCertificatesAdminController {
  constructor(private readonly service: BrokerCertificatesService) {}

  @Get()
  async findAll(@Query() pagination: PaginationQueryDto) {
    return this.service.paginate(pagination);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
