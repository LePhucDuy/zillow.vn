import { Injectable } from '@nestjs/common';
import { SmsService } from './services/sms.service';

@Injectable()
export class NotificationService {
  constructor(private readonly smsService: SmsService) {}

  getSmsService() {
    return this.smsService;
  }
}
