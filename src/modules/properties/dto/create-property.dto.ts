import {
  IsString,
  IsOptional,
  IsNumber,
  IsNotEmpty,
  IsPositive,
  Min,
  MaxLength,
  ValidateNested,
  IsEnum,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { PropertyStatus } from '@/shared/enums/property-status.enum';
import { PropertyTypeEntity } from '@/modules/property-types/entities/property-type.entity';
import { PropertyDirection } from '@/shared/enums/property-direction.enum';
import type { Point } from 'geojson';
import { LocationDto } from './location.dto';

export class CreatePropertyDto {
  @IsNumber()
  @IsNotEmpty()
  propertyType: PropertyTypeEntity;

  @IsString()
  @MaxLength(128)
  @IsNotEmpty()
  uniqueIdentifier: string;

  @IsString()
  @IsOptional()
  @MaxLength(256)
  title?: string;

  @IsString()
  @IsNotEmpty()
  slug: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsNumber()
  @IsOptional()
  @IsPositive()
  area?: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(256)
  address: string;

  @IsString()
  @IsOptional()
  provinceCode?: string;

  @IsString()
  @IsOptional()
  wardCode?: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => LocationDto)
  location?: LocationDto;

  @IsString()
  @IsOptional()
  @MaxLength(64)
  direction?: PropertyDirection;

  @IsNumber()
  @IsOptional()
  @Min(1)
  numberOfFloors?: number;

  @IsNumber()
  @IsOptional()
  @Min(1)
  numberOfBedrooms?: number;

  @IsNumber()
  @IsOptional()
  @Min(1)
  numberOfBathrooms?: number;

  @IsString()
  @MaxLength(128)
  @IsNotEmpty()
  legalStatus: string;

  @IsString()
  @IsOptional()
  @MaxLength(512)
  qrLink?: string;

  @IsString()
  @IsOptional()
  @IsEnum(PropertyStatus)
  status?: PropertyStatus = PropertyStatus.PENDING;
}
