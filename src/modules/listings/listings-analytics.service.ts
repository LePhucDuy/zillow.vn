import { ListingStatus } from '@/shared/enums/listing-status.enum';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ListingEntity } from './entities/listing.entity';

@Injectable()
export class ListingsAnalyticsService {
  constructor(
    @InjectRepository(ListingEntity)
    private readonly listingRepository: Repository<ListingEntity>,
  ) {}

  async getTotalListingsCount(userId?: number) {
    const where = userId ? { userId } : {};
    const total = await this.listingRepository.count({ where });
    const approvedCount = await this.listingRepository.count({
      where: { ...where, status: ListingStatus.APPROVED },
    });

    return {
      total,
      approvedCount,
      otherCount: total - approvedCount,
    };
  }
}
