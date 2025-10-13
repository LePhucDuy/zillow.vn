import { ApiProperty } from '@nestjs/swagger';
import { IsNumberString, IsOptional } from 'class-validator';

export class ListingsAnalyticsPriceDto {
  @ApiProperty({
    type: 'number',
    required: true,
  })
  @IsNumberString()
  year: number;

  @ApiProperty({
    required: false,
  })
  @IsOptional()
  provinceCode?: string;

  @ApiProperty({
    required: false,
  })
  @IsOptional()
  wardCode?: string;
}
