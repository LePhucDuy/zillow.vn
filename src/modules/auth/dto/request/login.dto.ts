import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({
    description: 'Phone number',
    default: '0987654321',
  })
  phone: string;

  @ApiProperty({
    default: 'Zillow@123',
  })
  password: string;

  @ApiProperty({
    nullable: true,
    default: null,
  })
  provinceCode?: string;
}
