import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BrokersModule } from '../brokers/brokers.module';
import { BrokerEntity } from '../brokers/entities/broker.entity';
import { UserEntity } from './entities/user.entity';
import { UserPasswordService } from './user-password.service';
import { UsersAdminController } from './users.admin.controller';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserEntity, BrokerEntity]),
    forwardRef(() => BrokersModule),
  ],
  controllers: [UsersController, UsersAdminController],
  providers: [UsersService, UserPasswordService],
  exports: [UsersService, UserPasswordService],
})
export class UsersModule {}
