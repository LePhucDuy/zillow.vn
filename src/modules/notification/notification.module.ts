import { HttpModule } from '@nestjs/axios';
import { Global, Module } from '@nestjs/common';
import { NotificationService } from './notification.service';
import { SmsService } from './services/sms.service';

@Global()
@Module({
  imports: [HttpModule],
  providers: [NotificationService, SmsService],
  exports: [NotificationService],
})
export class NotificationModule {}
