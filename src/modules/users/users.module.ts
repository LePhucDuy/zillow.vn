import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BrokersService } from '../brokers/brokers.service';
import { BrokerEntity } from '../brokers/entities/broker.entity';
import { UserEntity } from './entities/user.entity';
import { UserPasswordService } from './user-password.service';
import { UsersAdminController } from './users.admin.controller';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

@Module({
  imports: [TypeOrmModule.forFeature([UserEntity, BrokerEntity])],
  controllers: [UsersController, UsersAdminController],
  providers: [UsersService, UserPasswordService, BrokersService],
  exports: [UsersService, UserPasswordService],
})
export class UsersModule {}
