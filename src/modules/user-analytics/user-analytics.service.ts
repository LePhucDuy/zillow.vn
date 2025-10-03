import { Injectable } from '@nestjs/common';
import { ListingsAnalyticsService } from '../listings/listings-analytics.service';

@Injectable()
export class UserAnalyticsService {
  constructor(
    private readonly listingsAnalyticsService: ListingsAnalyticsService,
  ) {}

  getListingCount(userId?: number) {
    return this.listingsAnalyticsService.getTotalListingsCount(userId);
  }
}
