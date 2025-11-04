import { BrokerType } from '@/shared/enums/broker-type.enum';
import { ListerType } from '@/shared/enums/lister-type.enum';
import { ListingStatus } from '@/shared/enums/listing-status.enum';
import { Status } from '@/shared/enums/status.enum';
import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { BrokerEntity } from '../brokers/entities/broker.entity';
import { ListingEntity } from '../listings/entities/listing.entity';
import { PropertyEntity } from '../properties/entities/property.entity';
import { AnalyticsDto } from './dto/response/analytics-response.dto';
import { BrokerStatus } from '@/shared/enums/broker-status.enum';

@Injectable()
export class PublicAnalyticsService {
  constructor(private readonly dataSource: DataSource) {}

  async getAnalyticsCount(): Promise<AnalyticsDto> {
    const propertyCount = await this.dataSource
      .getRepository(PropertyEntity)
      .count();
    const brokerEnterpriseCount =
      (await this.dataSource.getRepository(BrokerEntity).countBy({
        brokerType: BrokerType.ENTERPRISE,
        user: {
          brokerStatus: BrokerStatus.APPROVED,
        },
      })) || 0;
    const brokerIndividualCount =
      (await this.dataSource.getRepository(BrokerEntity).countBy({
        brokerType: BrokerType.INDIVIDUAL,
        user: {
          brokerStatus: BrokerStatus.APPROVED,
        },
      })) || 0;
    const listingCountOfOwner =
      (await this.dataSource.getRepository(ListingEntity).countBy({
        listerType: ListerType.OWNER,
        status: ListingStatus.APPROVED,
      })) || 0;
    return {
      propertyCount,
      brokerEnterpriseCount,
      brokerIndividualCount,
      listingCountOfOwner,
    };
  }
}
