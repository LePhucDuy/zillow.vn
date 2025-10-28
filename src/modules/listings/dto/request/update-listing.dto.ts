import { CreatePropertyDto } from '@/modules/properties/dto/request/create-property.dto';
import { CreatePropertyOwnerDto } from '@/modules/property-owners/dto/request/create-property-owner.dto';
import { ListerType } from '@/shared/enums/lister-type.enum';
import { ListingType } from '@/shared/enums/listing-type.enum';
import { PriceUnit } from '@/shared/enums/price-unit.enun';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsArray,
  IsDateString,
  IsEnum,
  IsNumber,
  IsOptional,
} from 'class-validator';

export class UpdateListingDto {
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  @ApiPropertyOptional()
  listingCategoryId?: number;

  @IsOptional()
  @IsEnum(ListerType)
  @ApiPropertyOptional({ enum: ListerType })
  listerType?: ListerType;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  @ApiPropertyOptional()
  price?: number;

  @IsOptional()
  @IsEnum(PriceUnit)
  @ApiPropertyOptional({ enum: PriceUnit })
  priceUnit?: PriceUnit;

  @IsOptional()
  @ApiPropertyOptional()
  description?: string;

  @IsOptional()
  @IsArray()
  @ApiPropertyOptional({ type: [String] })
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      return value.split(',').map((v) => v.trim());
    }
    return value;
  })
  tags?: string[];

  @IsOptional()
  @IsArray()
  @ApiProperty({
    type: [String],
    required: false,
  })
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      return value.split(',').map((v) => v.trim());
    }
    return value;
  })
  videoLinks?: string[];

  @IsOptional()
  @IsEnum(ListingType)
  @ApiPropertyOptional({ enum: ListingType })
  listingType?: ListingType;

  @IsOptional()
  @IsDateString()
  @ApiPropertyOptional()
  expireAt?: Date;

  @IsOptional()
  @Type(() => CreatePropertyDto)
  @ApiPropertyOptional({ type: () => CreatePropertyDto })
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      try {
        return JSON.parse(value);
      } catch {
        return value;
      }
    }
    return value;
  })
  property?: CreatePropertyDto;

  @IsOptional()
  @Type(() => CreatePropertyOwnerDto)
  @ApiPropertyOptional({ type: () => CreatePropertyOwnerDto })
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      try {
        return JSON.parse(value);
      } catch {
        return value;
      }
    }
    return value;
  })
  propertyOwner?: CreatePropertyOwnerDto;

  @IsOptional()
  @ApiPropertyOptional()
  authorizationDocumentFileName?: string;

  @IsOptional()
  @ApiPropertyOptional()
  legalDocumentFileName?: string;
}
export class UpdateListingWithFilesDto extends UpdateListingDto {
  @ApiPropertyOptional({
    type: 'array',
    name: 'files',
    items: { type: 'string', format: 'binary' },
    required: false,
  })
  files?: any[];

  @ApiPropertyOptional({
    type: 'string',
    format: 'binary',
    required: false,
    description: 'Authorization document file',
  })
  authorizationDocument?: any;

  @ApiPropertyOptional({
    type: 'string',
    format: 'binary',
    required: false,
    description: 'Legal document file',
  })
  legalDocument?: any;

  @ApiProperty({
    required: false,
    type: 'string',
    format: 'binary',
    description: 'Listing Featured Image',
  })
  @IsOptional()
  featuredMedia?: any;
}
