import { ListingDocumentType } from '@/shared/enums/listing-document-type';
import { IsInt, IsNotEmpty, IsString } from 'class-validator';

export class CreateListingDocumentDto {
  @IsInt()
  listingId: number;

  @IsString()
  @IsNotEmpty()
  fileName: string;

  @IsString()
  @IsNotEmpty()
  fileType: ListingDocumentType;
}
