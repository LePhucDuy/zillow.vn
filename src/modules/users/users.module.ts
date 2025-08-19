import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from './entities/user.entity';
import { UsersAdminController } from './users.admin.controller';
import { BrokersService } from '../brokers/brokers.service';
import { BrokerEntity } from '../brokers/entities/broker.entity';

@Module({
  imports: [TypeOrmModule.forFeature([UserEntity, BrokerEntity])],
  controllers: [UsersController, UsersAdminController],
  providers: [UsersService, BrokersService],
  exports: [UsersService],
})
export class UsersModule {}
