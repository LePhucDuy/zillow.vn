import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { CreateListingSnapshotDto } from './create-listing-snapshot.dto';
import { ListingStatus } from '@/shared/enums/listing-status.enum';
import { IsEnum, IsOptional, IsString } from 'class-validator';

export class UpdateSnapshotStatusDto {
  @ApiPropertyOptional({ enum: ListingStatus })
  @IsEnum(ListingStatus)
  status: ListingStatus;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  rejectedReason?: string;
}
