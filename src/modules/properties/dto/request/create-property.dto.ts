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
import { PropertyDirection } from '@/shared/enums/property-direction.enum';
import { LocationDto } from './location.dto';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePropertyDto {
  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  propertyTypeId: number;

  @IsString()
  @MaxLength(128)
  @IsNotEmpty()
  @ApiProperty()
  uniqueIdentifier: string;

  @IsString()
  @IsOptional()
  @MaxLength(256)
  @ApiProperty()
  title?: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  slug: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  description?: string;

  @IsNumber()
  @IsOptional()
  @IsPositive()
  @ApiProperty()
  area?: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(256)
  @ApiProperty()
  address: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  provinceCode?: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  wardCode?: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => LocationDto)
  @ApiProperty({
    example: { lat: 10.762622, lng: 106.660172 },
  })
  @Transform(({ value }) => {
    if (value?.lat && value?.lng) {
      return new LocationDto(value.lat, value.lng);
    }
    return value;
  })
  location?: LocationDto;

  @IsOptional()
  @IsEnum(PropertyDirection)
  @ApiProperty()
  direction?: PropertyDirection;

  @IsNumber()
  @IsOptional()
  @Min(1)
  @ApiProperty()
  numberOfFloors?: number;

  @IsNumber()
  @IsOptional()
  @Min(1)
  @ApiProperty()
  numberOfBedrooms?: number;

  @IsNumber()
  @IsOptional()
  @Min(1)
  @ApiProperty()
  numberOfBathrooms?: number;

  @IsString()
  @MaxLength(128)
  @IsNotEmpty()
  @ApiProperty()
  legalStatus: string;
}
