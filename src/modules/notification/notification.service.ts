import { Injectable } from '@nestjs/common';
import { SmsOtpService } from './services/sms-otp.service';

@Injectable()
export class NotificationService {
  constructor(private readonly smsOtpservice: SmsOtpService) {}

  getSmsOtpService() {
    return this.smsOtpservice;
  }
}
