import { PartialType } from '@nestjs/swagger';
import { CreateListingDocumentDto } from './create-listing-document.dto';

export class UpdateListingDocumentDto extends PartialType(CreateListingDocumentDto) {}
