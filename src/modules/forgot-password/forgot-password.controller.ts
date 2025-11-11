import { Body, Controller, NotFoundException, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { UsersService } from '../users/users.service';
import { RequestOtpDto } from './dto/request-otp.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { ForgotPasswordService } from './forgot-password.service';

@Controller({
  path: 'auth/forgot-password',
  version: '1',
})
@ApiTags('Forgot Password')
export class ForgotPasswordController {
  constructor(
    private readonly forgotPasswordService: ForgotPasswordService,
    private readonly usersService: UsersService,
  ) {}

  private async _ensureUserExists(phone: string) {
    const user = await this.usersService.findOneByPhone(phone);
    if (!user) {
      throw new NotFoundException('USER_NOT_FOUND');
    }

    return user;
  }

  @Post('request-otp')
  async requestOtp(@Body() body: RequestOtpDto) {
    const user = await this._ensureUserExists(body.phone);
    await this.forgotPasswordService.createOtp(user);
    return { message: 'OTP_SENT' };
  }

  @Post('reset-password')
  async resetPassword(@Body() body: ResetPasswordDto) {
    const user = await this._ensureUserExists(body.phone);
    await this.forgotPasswordService.resetPassword(
      user,
      body.otpCode,
      body.newPassword,
    );
    return { message: 'PASSWORD_RESET' };
  }
}
