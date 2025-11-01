import { forwardRef, Module } from '@nestjs/common';
import { BrokerProfilesService } from './broker-profiles.service';
import { BrokerProfilesController } from './broker-profiles.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BrokerProfileEntity } from './entities/broker-profile.entity';
import { BrokersModule } from '../brokers/brokers.module';
import { BrokerRegisteredListener } from './listeners/broker-registered.listener';

@Module({
  imports: [
    TypeOrmModule.forFeature([BrokerProfileEntity]),
    forwardRef(() => BrokersModule),
  ],
  controllers: [BrokerProfilesController],
  providers: [BrokerProfilesService, BrokerRegisteredListener],
  exports: [BrokerProfilesService],
})
export class BrokerProfilesModule {}
