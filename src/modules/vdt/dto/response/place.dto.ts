import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsOptional, IsString, ValidateNested } from 'class-validator';
import { PlaceAdmin } from './place-admin.dto';
import { PlaceStreet } from './place-street.dto';

export class Place {
  @ApiPropertyOptional({ example: 'pl_001', description: 'Unique place ID' })
  @IsOptional()
  @IsString()
  id?: string;

  @ApiPropertyOptional({
    example: 'Bitexco Financial Tower',
    description: 'Place name',
  })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({
    example: 'Bitexco, Nguyen Hue Street',
    description: 'Full label or display name',
  })
  @IsOptional()
  @IsString()
  label?: string;

  @ApiPropertyOptional({
    example: '36',
    description: 'House number or address number',
  })
  @IsOptional()
  @IsString()
  housenumber?: string;

  @ApiPropertyOptional({
    type: () => PlaceStreet,
    description: 'Street-level details',
  })
  @IsOptional()
  @ValidateNested()
  @Type(() => PlaceStreet)
  street?: PlaceStreet;

  @ApiPropertyOptional({
    example: '700000',
    description: 'Primary postal code',
  })
  @IsOptional()
  @IsString()
  postcode?: string;

  @ApiPropertyOptional({
    example: '700000',
    description: 'Validated postal code (e.g., verified or standardized)',
  })
  @IsOptional()
  @IsString()
  vpostcode?: string;

  @ApiPropertyOptional({
    type: [PlaceAdmin],
    description: 'List of administrative hierarchy levels',
  })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PlaceAdmin)
  admins?: PlaceAdmin[];

  @ApiPropertyOptional({
    description: 'Optional administrative metadata (untyped)',
  })
  @IsOptional()
  admin?: any;

  @ApiPropertyOptional({
    example: 'VN',
    description: 'Country code (ISO 3166-1 alpha-2)',
  })
  @IsOptional()
  @IsString()
  country_code?: string;
}
