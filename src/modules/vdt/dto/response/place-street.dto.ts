import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsOptional, IsString } from 'class-validator';

export class PlaceStreet {
  @ApiPropertyOptional({ example: 'st_001', description: 'Unique street ID' })
  @IsOptional()
  @IsString()
  id?: string;

  @ApiPropertyOptional({ example: 'Nguyen Hue', description: 'Street name' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({
    example: 'Nguyen Hue Street',
    description: 'Street label',
  })
  @IsOptional()
  @IsString()
  label?: string;

  @ApiPropertyOptional({
    example: ['700000'],
    description: 'List of postal codes for this street',
    type: [String],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  postcodes?: string[];
}
