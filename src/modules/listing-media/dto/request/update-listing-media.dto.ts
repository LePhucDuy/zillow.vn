import { PartialType } from '@nestjs/swagger';
import { CreateListingMediaDto } from './create-listing-media.dto';

export class UpdateListingMediaDto extends PartialType(CreateListingMediaDto) {}
