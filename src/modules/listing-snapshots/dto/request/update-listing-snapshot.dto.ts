import { PartialType } from '@nestjs/swagger';
import { CreateListingSnapshotDto } from './create-listing-snapshot.dto';

export class UpdateListingSnapshotDto extends PartialType(
  CreateListingSnapshotDto,
) {}
