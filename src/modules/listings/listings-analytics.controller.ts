import { ListingType } from '@/shared/enums/listing-type.enum';
import { Controller, Get, Query } from '@nestjs/common';
import { ApiQuery } from '@nestjs/swagger';
import { ListingsAnalyticsService } from './listings-analytics.service';

@Controller({
  path: 'listings-analytics',
  version: '1',
})
export class ListingsAnalyticsController {
  constructor(
    private readonly listingsAnalyticsService: ListingsAnalyticsService,
  ) {}

  @Get('price-histories')
  @ApiQuery({
    name: 'listingType',
    enum: ListingType,
    required: true,
  })
  async getPriceHistories(
    @Query('listingId') listingId: number,
    @Query('listingType') listingType: ListingType,
  ) {
    return this.listingsAnalyticsService.getPriceHistories(
      listingId,
      listingType,
    );
  }
}
