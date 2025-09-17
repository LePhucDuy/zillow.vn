import { UpdatePropertyDto } from '@/modules/properties/dto/request/update-property.dto';
import { UpdatePropertyOwnerDto } from '@/modules/property-owners/dto/request/update-property-owner.dto';
import { ListerType } from '@/shared/enums/lister-type.enum';
import { ListingType } from '@/shared/enums/listing-type.enum';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsDateString,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class UpdateListingDto {
  @ApiProperty()
  @IsOptional()
  @IsNumber()
  listingCategoryId?: number;

  @ApiProperty()
  @IsOptional()
  @IsEnum(ListerType)
  listerType?: ListerType;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  price?: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  priceUnit?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty()
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];

  @ApiProperty()
  @IsOptional()
  @IsEnum(ListingType)
  listingType?: ListingType;

  @ApiProperty()
  @IsOptional()
  @IsDateString()
  expireAt?: Date;

  @ApiProperty()
  @IsOptional()
  @Type(() => UpdateListingDto)
  property?: UpdatePropertyDto;

  @ApiProperty()
  @IsOptional()
  @Type(() => UpdatePropertyOwnerDto)
  owner?: UpdatePropertyOwnerDto;
}
