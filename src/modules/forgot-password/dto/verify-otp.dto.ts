import { IsVietnamesePhone } from '@/core/decorator/is-vietnamese-phone.decorator';
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class VerifyOtpDto {
  @IsVietnamesePhone()
  @ApiProperty({ default: '0987654321' })
  phone: string;

  @IsNotEmpty()
  @ApiProperty({ default: '1234' })
  otpCode: string;
}
