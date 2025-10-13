import { PropertyDirection } from '@/shared/enums/property-direction.enum';
import { ApiProperty } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import { LocationDto } from './location.dto';
import { LegalDocumentStatus } from '@/shared/enums/legal-document-status.enum';

export class CreatePropertyDto {
  @IsString()
  @MaxLength(128)
  @IsNotEmpty()
  @ApiProperty({
    description: 'Số tờ/thửa đất',
  })
  uniqueIdentifier: string;

  @IsOptional()
  slug: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    required: false,
  })
  description?: string;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  area?: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(256)
  @ApiProperty()
  address: string;

  @ApiProperty({
    default: '79',
    description: 'Hồ Chí Minh',
  })
  @IsNotEmpty()
  provinceCode?: string;

  @ApiProperty({
    default: '26890',
    description: 'Phường Hạnh Thông',
  })
  @IsNotEmpty()
  wardCode?: string;

  @IsNotEmpty()
  @ValidateNested()
  @Type(() => LocationDto)
  @ApiProperty({
    example: { lat: 10.762622, lng: 106.660172 },
  })
  @Transform(({ value }) => {
    if (value?.lat && value?.lng) {
      return new LocationDto(value.lat, value.lng);
    } else if (value?.latitude && value?.longitude) {
      return new LocationDto(value.latitude, value.longitude);
    }
    return value;
  })
  location?: LocationDto;

  @ApiProperty()
  @IsOptional()
  @IsObject()
  multiPolygon?: {
    type: 'MultiPolygon';
    coordinates: number[][][][];
  };

  @IsEnum(PropertyDirection)
  @IsNotEmpty()
  @ApiProperty({
    enum: PropertyDirection,
  })
  direction?: PropertyDirection;

  @IsNumber()
  @Min(1)
  @IsNotEmpty()
  @ApiProperty()
  numberOfFloors?: number;

  @IsNumber()
  @Min(0)
  @IsNotEmpty()
  @ApiProperty()
  numberOfBedrooms?: number;

  @IsNumber()
  @Min(0)
  @IsNotEmpty()
  @ApiProperty()
  numberOfBathrooms?: number;

  @IsEnum(LegalDocumentStatus)
  @IsNotEmpty()
  @ApiProperty()
  legalStatus: LegalDocumentStatus;
}
