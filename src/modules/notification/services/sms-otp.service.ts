import { HttpService } from '@nestjs/axios';
import { Injectable, Logger } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';
import { INotificationService } from '../interfaces/notification-service.interface';

@Injectable()
export class SmsOtpService implements INotificationService {
  private readonly logger = new Logger(SmsOtpService.name);

  constructor(private readonly httpService: HttpService) {}

  async send(to: string, message: string): Promise<void> {
    try {
      // const timestamp = format(new Date(), 'yyyyMMddHHmm');
      // const rawString = '092k7@sqX$09Eh3$DLS8#32' + timestamp;
      // const key = crypto.createHash('md5').update(rawString).digest('hex');

      // Create form data
      const formData = new URLSearchParams();
      formData.append('key', 'a36b62970cb73d02780d9a3cef12655d');
      formData.append('do', 'zillow.vn');
      formData.append('dt', to);
      formData.append('nd', message);

      const response = await firstValueFrom(
        this.httpService.post(
          'https://escovietnam.vn/Esco-Api/sms-send-otp.htm',
          formData,
          {
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded',
            },
          },
        ),
      );

      // console.log('OTP SMS Response:', response.data);
      if (response.data.error == 1) {
        throw new Error(response.data.error_text);
      }
    } catch (error) {
      this.logger.error(`Failed to send OTP SMS to ${to}:`, error.message);
      throw new Error(error.message || 'Failed to send OTP SMS');
    }
  }
}
