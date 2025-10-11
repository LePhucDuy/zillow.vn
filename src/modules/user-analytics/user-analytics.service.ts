import { Injectable } from '@nestjs/common';
import { ListingCategoriesService } from '../listing-categories/listing-categories.service';
import { ListingsAnalyticsService } from '../listings/listings-analytics.service';

@Injectable()
export class UserAnalyticsService {
  constructor(
    private readonly listingsAnalyticsService: ListingsAnalyticsService,
    private readonly listingCategoryService: ListingCategoriesService,
  ) {}

  getListingCount(userId?: number) {
    return this.listingsAnalyticsService.getTotalListingsCount(userId);
  }

  getListingCategoryCount(userId?: number) {
    return this.listingCategoryService.countListingByCategory(userId);
  }
}
