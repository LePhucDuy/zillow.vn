import { ListingStatus } from '@/shared/enums/listing-status.enum';

export class ListingStatusEvent {
  static readonly name = 'listings.status';
  constructor(
    public readonly listingId: number,
    public readonly status: ListingStatus,
    public readonly rejected_reason: string,
  ) {}
}
