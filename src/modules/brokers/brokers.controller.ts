import { CurrentUser } from '@/core/decorator/user.decorator';
import { BrokerType } from '@/shared/enums/broker-type.enum';
import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AuthEntity } from '../auth/entities/auth.entity';
import { UserEntity } from '../users/entities/user.entity';
import { BrokersService } from './brokers.service';
import { CreateBrokerDto } from './dto/request/create-broker.dto';
import { UpdateBrokerDto } from './dto/request/update-broker.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller({
  path: 'brokers',
  version: '1',
})
@ApiBearerAuth()
@ApiTags('Brokers')
@UseGuards(JwtAuthGuard)
export class BrokersController {
  constructor(private readonly brokersService: BrokersService) {}

  @Post()
  async create(
    @CurrentUser() user: UserEntity,
    @Body() createBrokerDto: CreateBrokerDto,
  ) {
    if (createBrokerDto.brokerType === BrokerType.INDIVIDUAL) {
      return await this.brokersService.createIndividual(user, createBrokerDto);
    }
    return this.brokersService.createEnterPrise(user, createBrokerDto);
  }

  @Get(':id')
  async findOne(@Param('id') id: number) {
    return await this.brokersService.findOne({ where: { id } });
  }

  @Patch(':id')
  async update(
    @Param('id') id: number,
    @CurrentUser() user: AuthEntity,
    @Body() updateBrokerDto: UpdateBrokerDto,
  ) {
    if (!(await this.brokersService.isBroker(user.id))) {
      throw new BadRequestException('Người dùng không phải là môi giới');
    }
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
