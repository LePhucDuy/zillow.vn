import { UserRole } from '@/shared/enums/user.enum';
import { Controller, Delete, Get, Param, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Roles } from '../shared/constant/meta-data';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';
import { BrokersService } from './brokers.service';

@Controller({
  path: 'admin/brokers',
  version: '1',
})
@ApiBearerAuth()
@ApiTags('[ADMIN] Brokers')
@Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.MODERATOR)
export class BrokersAdminController {
  constructor(private readonly brokersService: BrokersService) {}

  @Get()
  async paginate(@Query() paginationQuery: PaginationQueryDto) {
    return await this.brokersService.paginate(paginationQuery);
  }

  @Delete(':id')
  async remove(@Param('id') id: number) {
    return await this.brokersService.remove(id);
  }
}
