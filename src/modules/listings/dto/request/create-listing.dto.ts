import { CreatePropertyDto } from '@/modules/properties/dto/request/create-property.dto';
import { CreatePropertyOwnerDto } from '@/modules/property-owners/dto/request/create-property-owner.dto';
import { ListerType } from '@/shared/enums/lister-type.enum';
import { ListingType } from '@/shared/enums/listing-type.enum';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsOptional,
  IsString,
  IsNumber,
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsArray,
} from 'class-validator';

export class CreateListingDto {
  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  @Type(() => Number)
  listingCategory: number;

  @IsEnum(ListerType)
  @ApiProperty({
    enum: ListerType,
  })
  listerType: ListerType;

  @IsNumber()
  @Type(() => Number)
  @ApiProperty()
  price: number;

  @IsOptional()
  @IsString()
  @ApiProperty()
  priceUnit?: string;

  @IsOptional()
  @IsString()
  @ApiProperty()
  description?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @ApiProperty({
    type: [String],
  })
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      return value.split(',').map((v) => v.trim());
    }
    return value;
  })
  tags?: string[];

  @IsEnum(ListingType)
  @ApiProperty({ enum: ListingType })
  listingType: ListingType;

  @IsOptional()
  @IsDateString()
  @ApiProperty()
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
    items: {
      type: 'string',
      format: 'binary',
    },
  })
  files: any;
}
