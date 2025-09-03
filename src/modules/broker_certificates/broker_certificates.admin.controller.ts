import {
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Query,
} from '@nestjs/common';

import { PaginationQueryDto } from '@/modules/shared/dto/pagination-query.dto';
import { UserRole } from '@/shared/enums/user.enum';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Roles } from '../shared/constant/meta-data';
import { BrokerCertificatesService } from './broker_certificates.service';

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
