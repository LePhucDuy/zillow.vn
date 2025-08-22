import { CurrentUser } from '@/core/decorator/user.decorator';
import { BrokerType } from '@/shared/enums/broker-type.enum';
import {
  Body,
  ConflictException,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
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
    if (await this.brokersService.ensureNotRegisterBroker(user.id))
      throw new ConflictException('User này đã đăng kí broker');
    if (await this.brokersService.findOne({ where: { userId: user.id } }))
      throw new ConflictException('User này đã có thông tin broker');

    if (createBrokerDto.brokerType === BrokerType.INDIVIDUAL) {
      return await this.brokersService.createIndividual(user, createBrokerDto);
    }
    return this.brokersService.createEnterPrise(user, createBrokerDto);
  }

  @Get(':id')
  async findOne(@Param('id') id: number) {
    return await this.brokersService.findOne({ where: { id } });
  }

  @Patch()
  async update(
    @CurrentUser() user: UserEntity,
    @Body() updateBrokerDto: UpdateBrokerDto,
  ) {
    if (updateBrokerDto.brokerType === BrokerType.INDIVIDUAL) {
      return await this.brokersService.updateIndividualBroker(
        user.id,
        updateBrokerDto,
      );
    }
    return await this.brokersService.updateEnterpriseBroker(
      user.id,
      updateBrokerDto,
    );
  }

  @Delete(':id')
  async remove(@Param('id') id: number) {
    return await this.brokersService.remove(id);
  }
}
