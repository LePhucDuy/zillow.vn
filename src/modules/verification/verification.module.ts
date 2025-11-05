import { HttpModule } from '@nestjs/axios';
import { forwardRef, Module } from '@nestjs/common';
import { EscoVerificationService } from './esco-verification.service';
import { VerificationController } from './verification.controller';
import { UsersModule } from '../users/users.module';
import { BrokersModule } from '../brokers/brokers.module';
import { ZillowVerificationService } from './zillow-verification.service';

@Module({
  imports: [
    HttpModule,
    forwardRef(() => UsersModule),
    forwardRef(() => BrokersModule),
  ],
  controllers: [VerificationController],
  providers: [EscoVerificationService, ZillowVerificationService],
})
export class VerificationModule {}
