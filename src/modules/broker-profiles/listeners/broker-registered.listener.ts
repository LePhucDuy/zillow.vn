import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { BrokerProfilesService } from '../../broker-profiles/broker-profiles.service';
import { BrokersService } from '@/modules/brokers/brokers.service';
import { BrokerRegisteredEvent } from '@/modules/brokers/events/broker-registered.event';
import { generateBrokerSlug } from '@/core/utils/string.util';

@Injectable()
export class BrokerRegisteredListener {
  private readonly logger = new Logger(BrokerRegisteredListener.name);

  constructor(
    private readonly brokersService: BrokersService,
    private readonly brokerProfilesService: BrokerProfilesService,
  ) {}

  @OnEvent(BrokerRegisteredEvent.name)
  async handleBrokerRegisteredEvent(event: BrokerRegisteredEvent) {
    const { brokerId, userId, fullName } = event;
    this.logger.log(`Received BrokerRegisteredEvent for brokerId: ${brokerId}`);

    const newProfile = await this.brokerProfilesService.create({
      brokerId,
    });

    await this.brokersService.updateBroker(userId, {
      slug: generateBrokerSlug(fullName, brokerId, newProfile.id),
    });

    this.logger.log(
      `Created BrokerProfile (id=${newProfile.id}) and updated slug for brokerId=${brokerId}`,
    );
  }
}
