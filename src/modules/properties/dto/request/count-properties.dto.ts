import { ApiProperty } from '@nestjs/swagger';
import { IsNumberString, IsOptional } from 'class-validator';

export class CountPropertiesDto {
  @ApiProperty({
    type: 'number',
    required: false,
  })
  @IsOptional()
  @IsNumberString()
  year?: string;
}
