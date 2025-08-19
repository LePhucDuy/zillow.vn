import { Module } from '@nestjs/common';
import { BrokersService } from './brokers.service';
import { BrokersController } from './brokers.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from '../users/users.module';
import { BrokerEntity } from './entities/broker.entity';
import { BrokersAdminController } from './brokers.admin.controller';
import { UserEntity } from '../users/entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([BrokerEntity, UserEntity]), UsersModule],
  controllers: [BrokersController, BrokersAdminController],
  providers: [BrokersService],
})
export class BrokersModule {}
