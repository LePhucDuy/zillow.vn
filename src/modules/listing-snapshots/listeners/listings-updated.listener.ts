import { Injectable } from '@nestjs/common';
import { ListingSnapshotsService } from '../listing-snapshots.service';
import { OnEvent } from '@nestjs/event-emitter';
import { ListingsUpdatedEvent } from '@/modules/listings/events/listings-updated.event';
import { ListingStatus } from '@/shared/enums/listing-status.enum';

@Injectable()
export class ListingsUpdatedListener {
  constructor(
    private readonly listingSnapshotsService: ListingSnapshotsService,
  ) {}

  @OnEvent(ListingsUpdatedEvent.name, { async: true })
  async handleListingUpdateEvent(event: ListingsUpdatedEvent) {
    await this.listingSnapshotsService.create({
      listingId: event.listingId,
      createdById: event.userId,
      rawData: {
        ...event.rawData,
        createdAt: event.createdAt,
        updatedAt: new Date().toISOString(),
      },
      status:
        event.status === ListingStatus.PENDING
          ? ListingStatus.UPDATED_PENDING
          : '',
    });
  }
}
