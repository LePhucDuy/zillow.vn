import { ListingDocumentType } from '@/shared/enums/listing-document-type';
import { ApiProperty } from '@nestjs/swagger';
import { IsOptional } from 'class-validator';

export class ListingDocumentFiltersDto {
  @ApiProperty({
    required: false,
    description: 'Lọc theo mã của tin đăng',
  })
  @IsOptional()
  listingId?: number;

  @IsOptional()
  @ApiProperty({
    required: false,
    enum: ListingDocumentType,
    description: 'Lọc theo loại tài liệu',
  })
  documentType?: ListingDocumentType;
}
