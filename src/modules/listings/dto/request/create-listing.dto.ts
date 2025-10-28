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
  IsNotEmpty,
  IsNumber,
  IsOptional,
} from 'class-validator';

export class CreateListingDto {
  @IsNumber()
  @IsNotEmpty()
  @ApiProperty({
    default: 1,
  })
  @Type(() => Number)
  listingCategoryId: number;

  @IsEnum(ListerType)
  @ApiProperty({
    enum: ListerType,
  })
  listerType: ListerType;

  @IsNumber()
  @Type(() => Number)
  @ApiProperty({
    default: 1,
  })
  price: number;

  @IsOptional()
  @IsEnum(PriceUnit)
  @ApiProperty({
    enum: PriceUnit,
    default: PriceUnit.BILLION,
  })
  priceUnit?: PriceUnit;

  @IsOptional()
  @ApiProperty({
    required: false,
  })
  description?: string;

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

  @IsEnum(ListingType)
  @ApiProperty({ enum: ListingType })
  listingType: ListingType;

  @IsOptional()
  @IsDateString()
  @ApiProperty({
    required: false,
  })
  expireAt?: Date;

  @IsOptional()
  @Type(() => CreatePropertyDto)
  @ApiProperty({ type: () => CreatePropertyDto })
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
}
export class CreateListingWithFilesDto extends CreateListingDto {
  @ApiProperty({
    type: 'array',
    name: 'files',
    items: {
      type: 'string',
      format: 'binary',
    },
  })
  files: any;

  @ApiProperty({
    required: false,
    type: 'string',
    format: 'binary',
    description: 'Authorization document file',
  })
  @IsOptional()
  authorizationDocument?: any;

  @ApiProperty({
    required: false,
    type: 'string',
    format: 'binary',
    description: 'Authorization document file',
  })
  @IsOptional()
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
