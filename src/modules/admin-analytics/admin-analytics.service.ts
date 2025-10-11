import { Injectable } from '@nestjs/common';
import { ListingCategoriesService } from '../listing-categories/listing-categories.service';
import { CountListingsDto } from '../listings/dto/request/count-listings.dto';
import { ListingsAnalyticsService } from '../listings/listings-analytics.service';
import { CountPropertiesResponseDto } from '../properties/dto/response/count-properties-response-dto';
import { PropertiesService } from '../properties/properties.service';
import { CountUserDto } from '../users/dto/request/count-user.dto';
import { UsersService } from '../users/users.service';

@Injectable()
export class AdminAnalyticsService {
  constructor(
    private readonly listingsAnalyticsService: ListingsAnalyticsService,
    private readonly propertiesService: PropertiesService,
    private readonly usersService: UsersService,
    private readonly listingCategoryService: ListingCategoriesService,
  ) {}

  getListingCount(countListingsDto: CountListingsDto) {
    return this.listingsAnalyticsService.countListingsByTimes(countListingsDto);
  }

  getPropertiesCount(): Promise<CountPropertiesResponseDto> {
    return this.propertiesService.countAllProperties();
  }

  getUserCount(analyticsDto: CountUserDto) {
    return this.usersService.userCountByYear(analyticsDto);
  }

  getListingCategoryCount() {
    return this.listingCategoryService.countListingByCategory();
  }
}
