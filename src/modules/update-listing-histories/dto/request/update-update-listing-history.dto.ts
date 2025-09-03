import { PartialType } from '@nestjs/swagger';
import { CreateUpdateListingHistoryDto } from './create-update-listing-history.dto';

export class UpdateUpdateListingHistoryDto extends PartialType(CreateUpdateListingHistoryDto) {}
