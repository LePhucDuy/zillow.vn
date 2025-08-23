import { BrokerRemovedEvent } from '@/modules/brokers/events/broker-removed.event';
import { MinioClientService } from '@/modules/minio-client/minio-client.service';
import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';

@Injectable()
export class BrokerRemovedListener {
  private readonly logger = new Logger(BrokerRemovedListener.name);

  constructor(private readonly minioClientService: MinioClientService) {}

  @OnEvent(BrokerRemovedEvent.name)
  async handleEvent(event: BrokerRemovedEvent) {
    try {
      this.logger.log(
        `Start broker removed event for broker ID: ${event.brokerId}`,
      );
      await this.minioClientService.removeFolder(`brokers/${event.brokerId}/`);
    } catch (error) {
      this.logger.error(`Failed to remove broker folder: ${error.message}`);
    }
  }
}
