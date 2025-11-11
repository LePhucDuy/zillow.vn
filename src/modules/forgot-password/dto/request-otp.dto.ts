import { IsVietnamesePhone } from '@/core/decorator/is-vietnamese-phone.decorator';
import { ApiProperty } from '@nestjs/swagger';

export class RequestOtpDto {
  @IsVietnamesePhone()
  @ApiProperty({
    default: '0987654321',
  })
  phone: string;
}
