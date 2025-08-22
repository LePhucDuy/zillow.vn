import { UserRole } from '@/shared/enums/user.enum';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Roles } from '../shared/constant/meta-data';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';
import { BrokersService } from './brokers.service';
import { UpdateBrokerDto } from './dto/request/update-broker.dto';
import { BrokerType } from '@/shared/enums/broker-type.enum';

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

  @Patch(':id')
  async update(
    @Param('id') id: number,
    @Body() updateBrokerDto: UpdateBrokerDto,
  ) {
    if (updateBrokerDto.brokerType === BrokerType.INDIVIDUAL) {
      return await this.brokersService.updateIndividualBroker(
        id,
        updateBrokerDto,
      );
    }
    return await this.brokersService.updateEnterpriseBroker(
      id,
      updateBrokerDto,
    );
  }

  @Delete(':id')
  async remove(@Param('id') id: number) {
    return await this.brokersService.remove(id);
  }
}
