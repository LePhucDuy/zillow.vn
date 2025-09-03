import { IsInt, IsNotEmpty, IsString } from 'class-validator';

export class CreateListingDocumentDto {
  @IsInt()
  listingId: number;

  @IsString()
  @IsNotEmpty()
  fileName: string;

  @IsString()
  @IsNotEmpty()
  fileType: string;
}
