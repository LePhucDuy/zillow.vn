import { ListerType } from '@/shared/enums/lister-type.enum';
import { ListingType } from '@/shared/enums/listing-type.enum';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsOptional,
  IsString,
  IsNumber,
  IsDateString,
  IsEnum,
  ValidateNested,
  MaxLength,
  IsNotEmpty,
} from 'class-validator';

export class CreateListingDto {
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
