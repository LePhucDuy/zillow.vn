import { Injectable } from '@nestjs/common';
import { ListingSnapshotsService } from '../listing-snapshots.service';
import { OnEvent } from '@nestjs/event-emitter';
import { ListingStatusEvent } from '@/modules/listings/events/listings-status.event';

@Injectable()
export class ListingStatusListener {
  constructor(
    private readonly listingSnapshotService: ListingSnapshotsService,
  ) {}

  @OnEvent(ListingStatusEvent.name, { async: true })
  async handleListingStatusEvent(event: ListingStatusEvent) {
    console.log('event', event);
    this.listingSnapshotService.updateLatestStatusSnapshot(
      event.listingId,
      event.status,
      event.rejected_reason,
    );
  }
}
