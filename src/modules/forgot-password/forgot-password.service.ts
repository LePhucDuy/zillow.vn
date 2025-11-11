import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotificationService } from '../notification/notification.service';
import { UserEntity } from '../users/entities/user.entity';
import { UserPasswordService } from '../users/user-password.service';
import { ForgotPasswordOtp } from './entities/forgot-password.entity';

@Injectable()
export class ForgotPasswordService {
  private readonly logger = new Logger(ForgotPasswordService.name);

  constructor(
    @InjectRepository(ForgotPasswordOtp)
    private readonly forgotPasswordOtpRepository: Repository<ForgotPasswordOtp>,
    private readonly userPasswordService: UserPasswordService,
    private readonly notificationService: NotificationService,
  ) {}

  private async _canCreateNewOtp(userId: number): Promise<void> {
    const existingOtp = await this.forgotPasswordOtpRepository.findOne({
      where: { userId: userId },
    });

    if (existingOtp) {
      const now = new Date();
      const diff = (now.getTime() - existingOtp.expiresAt.getTime()) / 1000;
      // user can request new OTP only after 1 minute before expiry of previous OTP
      if (diff < -240) {
        throw new BadRequestException('OTP_REQUEST_TOO_FREQUENT');
      }
    }
  }

  async createOtp(user: UserEntity) {
    await this._canCreateNewOtp(user.id);

    const otpCode = Math.floor(1000 + Math.random() * 9000).toString(); // 4-digit OTP
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // OTP valid for 5 minutes

    const otpEntry = this.forgotPasswordOtpRepository.create({
      userId: user.id,
      otpCode: otpCode,
      expiresAt: expiresAt,
    });

    return this.forgotPasswordOtpRepository
      .upsert(otpEntry, ['userId'])
      .then(async (result) => {
        const smsOtpService = this.notificationService.getSmsOtpService();
        await smsOtpService.send(user.phone, otpCode);
        this.logger.log(`Sent OTP to phone ${user.phone}: ${otpCode}`);
        return result;
      });
  }

  async verifyDto(userId: number, otpCode: string) {
    const otpEntry = await this.forgotPasswordOtpRepository.findOne({
      where: { userId: userId, otpCode: otpCode },
    });

    if (!otpEntry) {
      throw new NotFoundException('OTP_NOT_FOUND');
    }

    if (otpEntry.expiresAt < new Date()) {
      throw new BadRequestException('OTP_EXPIRED');
    }

    return true;
  }

  async resetPassword(user: UserEntity, otpCode: string, newPassword: string) {
    await this.verifyDto(user.id, otpCode);
    await this.userPasswordService.updatePassword(user.id, newPassword);
    await this.forgotPasswordOtpRepository.delete({ userId: user.id });
    return true;
  }
}
