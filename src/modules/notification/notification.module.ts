import { HttpModule } from '@nestjs/axios';
import { Global, Module } from '@nestjs/common';
import { NotificationService } from './notification.service';
import { SmsOtpService } from './services/sms-otp.service';

@Global()
@Module({
  imports: [HttpModule],
  providers: [NotificationService, SmsOtpService],
  exports: [NotificationService],
})
export class NotificationModule {}
