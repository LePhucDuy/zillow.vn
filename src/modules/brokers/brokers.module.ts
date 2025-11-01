import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BrokerCertificatesModule } from '../broker_certificates/broker_certificates.module';
import { UserEntity } from '../users/entities/user.entity';
import { UsersModule } from '../users/users.module';
import { BrokersAdminController } from './brokers.admin.controller';
import { BrokersController } from './brokers.controller';
import { BrokersService } from './brokers.service';
import { BrokerEntity } from './entities/broker.entity';
import { ListingsModule } from '../listings/listings.module';
import { BrokerProfilesModule } from '../broker-profiles/broker-profiles.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([BrokerEntity, UserEntity]),
    forwardRef(() => UsersModule),
    BrokerCertificatesModule,
    forwardRef(() => ListingsModule),
    forwardRef(() => BrokerProfilesModule),
  ],
  controllers: [BrokersController, BrokersAdminController],
  providers: [BrokersService],
  exports: [BrokersService],
})
export class BrokersModule {}
