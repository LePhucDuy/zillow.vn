import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { ListingSnapshotsService } from '../listing-snapshots.service';
import { ListingsRegisteredEvent } from '@/modules/listings/events/listings-registered.event';

@Injectable()
export class ListingSnapshotsListener {
  constructor(
    private readonly listingSnapshotsService: ListingSnapshotsService,
  ) {}

  @OnEvent(ListingsRegisteredEvent.name, { async: true })
  async handleListingCreatedEvent(event: ListingsRegisteredEvent) {
    await this.listingSnapshotsService.create({
      listingId: event.listingId,
      createdById: event.createdById,
      rawData: {
        ...event.rawData,
        createdAt: new Date().toISOString(),
        updatedAt: '',
      },
    });
  }
}
