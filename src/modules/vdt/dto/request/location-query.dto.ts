import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class LocationQueryDto {
  @ApiProperty({ example: 10.7769, description: 'Latitude coordinate' })
  @IsNotEmpty()
  @IsNumber()
  @Type(() => Number)
  lat: number;

  @ApiProperty({ example: 106.7009, description: 'Longitude coordinate' })
  @IsNotEmpty()
  @IsNumber()
  @Type(() => Number)
  lng: number;
}
