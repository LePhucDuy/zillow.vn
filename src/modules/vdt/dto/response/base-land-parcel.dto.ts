import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsNumber, IsOptional, IsString, ValidateNested } from 'class-validator';
import { LandGeometry } from './land-geometry.dto';

export class BaseLandParcel {
  @ApiPropertyOptional({ example: 101, description: 'Unique parcel ID' })
  @IsOptional()
  @IsNumber()
  id?: number;

  @ApiPropertyOptional({ example: '12', description: 'Sheet number of the land parcel' })
  @IsOptional()
  @IsString()
  sheet_number?: string;

  @ApiPropertyOptional({ example: '34', description: 'Plot number of the land parcel' })
  @IsOptional()
  @IsString()
  plot_number?: string;

  @ApiPropertyOptional({ type: () => LandGeometry, description: 'Geographical boundary of the land parcel' })
  @IsOptional()
  @ValidateNested()
  @Type(() => LandGeometry)
  geometry?: LandGeometry;

  @ApiPropertyOptional({ example: 120.5, description: 'Area of the land parcel (m²)' })
  @IsOptional()
  @IsNumber()
  area?: number;

  @ApiPropertyOptional({ example: 10.7769, description: 'Latitude coordinate' })
  @IsOptional()
  @IsNumber()
  latitude?: number;

  @ApiPropertyOptional({ example: 106.7009, description: 'Longitude coordinate' })
  @IsOptional()
  @IsNumber()
  longitude?: number;

  @ApiPropertyOptional({ example: 'ODT', description: 'Land usage code (e.g., residential, agricultural)' })
  @IsOptional()
  @IsString()
  usage_code?: string;

  @ApiPropertyOptional({ example: '36 Nguyen Hue, District 1', description: 'Address of the land parcel' })
  @IsOptional()
  @IsString()
  address?: string;

  @ApiPropertyOptional({ example: 'Ben Nghe', description: 'Ward name' })
  @IsOptional()
  @IsString()
  ward_name?: string;

  @ApiPropertyOptional({ example: 'District 1', description: 'District name' })
  @IsOptional()
  @IsString()
  district_name?: string;

  @ApiPropertyOptional({ example: 'Ho Chi Minh City', description: 'Province name' })
  @IsOptional()
  @IsString()
  province_name?: string;

  @ApiPropertyOptional({ example: 123, description: 'Ward ID' })
  @IsOptional()
  @IsNumber()
  ward_id?: number;

  @ApiPropertyOptional({ example: 45, description: 'District ID' })
  @IsOptional()
  @IsNumber()
  district_id?: number;

  @ApiPropertyOptional({ example: 1, description: 'Province ID' })
  @IsOptional()
  @IsNumber()
  province_id?: number;
}
