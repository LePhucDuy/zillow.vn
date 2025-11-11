import { IsVietnamesePhone } from '@/core/decorator/is-vietnamese-phone.decorator';
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, MinLength } from 'class-validator';

export class ResetPasswordDto {
  @ApiProperty({
    example: '0987654321',
  })
  @IsVietnamesePhone()
  phone: string;

  @ApiProperty({
    example: '123456',
  })
  @IsNotEmpty()
  otpCode: string;

  @ApiProperty({
    example: 'NewSecurePassword123!',
  })
  @IsNotEmpty()
  @MinLength(6)
  newPassword: string;
}
