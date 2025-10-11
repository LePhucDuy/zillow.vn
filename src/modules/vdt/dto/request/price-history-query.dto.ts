import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class PriceHistoryQueryDto {
  @ApiProperty({
    example: '100027166',
    description: 'Ward code for price history lookup',
  })
  @IsNotEmpty()
  @IsString()
  wardCode: string;
}
