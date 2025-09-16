import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsObject } from 'class-validator';

export class CreateListingSnapshotDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsNumber()
  listingId: number;

  @ApiProperty()
  @IsNotEmpty()
  @IsNumber()
  updatedById: number;

  @ApiProperty()
  @IsNotEmpty()
  @IsObject()
  updatedData: Record<string, any>;
}
