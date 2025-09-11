import { ListerType } from '@/shared/enums/lister-type.enum';
import { ListingType } from '@/shared/enums/listing-type.enum';
import { ApiProperty } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsOptional,
  IsString,
  IsNumber,
  IsDateString,
  IsEnum,
  MaxLength,
  IsNotEmpty,
  IsArray,
} from 'class-validator';

export class CreateListingDto {
  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  @Type(() => Number)
  propertyTypeId: number;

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

  @IsString()
  @MaxLength(128)
  @IsNotEmpty()
  @ApiProperty()
  uniqueIdentifier: string;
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
