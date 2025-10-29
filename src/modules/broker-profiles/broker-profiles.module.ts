import { Module } from '@nestjs/common';
import { BrokerProfilesService } from './broker-profiles.service';
import { BrokerProfilesController } from './broker-profiles.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BrokerProfileEntity } from './entities/broker-profile.entity';

@Module({
  imports: [TypeOrmModule.forFeature([BrokerProfileEntity])],
  controllers: [BrokerProfilesController],
  providers: [BrokerProfilesService],
  exports: [BrokerProfilesService],
})
export class BrokerProfilesModule {}
