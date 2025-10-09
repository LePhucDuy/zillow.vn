import { ApiProperty } from '@nestjs/swagger';
import { IsNumberString, IsOptional } from 'class-validator';

export class CountUserDto {
  @ApiProperty({
    type: 'number',
    required: false,
  })
  @IsOptional()
  @IsNumberString()
  year?: number;
}
