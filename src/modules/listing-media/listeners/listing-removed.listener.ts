import { ListingsRemovedEvent } from '@/modules/listings/events/listings-removed.event';
import { MinioClientService } from '@/modules/minio-client/minio-client.service';
import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';

@Injectable()
export class ListingRemovedListener {
  private readonly logger = new Logger(ListingRemovedListener.name);

  constructor(private readonly minioClientService: MinioClientService) {}

  @OnEvent(ListingsRemovedEvent.name)
  async handleEvent(event: ListingsRemovedEvent) {
    try {
      this.logger.log(
        `Start listing removed event for listing ID: ${event.listingId}`,
      );
      await this.minioClientService.deleteFolder(
        `listings/${event.listingId}/`,
      );
    } catch (error) {
      this.logger.error(`Failed to remove listing folder: ${error.message}`);
    }
  }
}
