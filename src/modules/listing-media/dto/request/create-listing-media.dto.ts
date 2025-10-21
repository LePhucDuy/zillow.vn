import { ListingMediaType } from '@/shared/enums/listing-media-type.enum';
import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateListingMediaDto {
  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  listingId: number;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  type: ListingMediaType;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  url: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  originalName: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  mimeType: string;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  size: number;

  @IsBoolean()
  @ApiProperty()
  isFeatured: boolean;
}
