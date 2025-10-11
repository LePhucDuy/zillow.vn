import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsOptional, IsString } from 'class-validator';

export class PlaceAdmin {
  @ApiPropertyOptional({
    example: 'adm_123',
    description: 'Unique administrative ID',
  })
  @IsOptional()
  @IsString()
  id?: string;

  @ApiPropertyOptional({
    example: 'District 1',
    description: 'Administrative area name',
  })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({
    example: 'District 1, HCMC',
    description: 'Label for display',
  })
  @IsOptional()
  @IsString()
  label?: string;

  @ApiPropertyOptional({
    example: 'district',
    description: 'Administrative class type (e.g., ward, district, province)',
  })
  @IsOptional()
  @IsString()
  class_name?: string;

  @ApiPropertyOptional({
    example: ['700000'],
    description: 'Postal codes within this administrative area',
    type: [String],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  postcodes?: string[];
}
