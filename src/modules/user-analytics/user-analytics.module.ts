import { Module } from '@nestjs/common';
import { ListingCategoriesModule } from '../listing-categories/listing-categories.module';
import { ListingsModule } from '../listings/listings.module';
import { UserAnalyticsController } from './user-analytics.controller';
import { UserAnalyticsService } from './user-analytics.service';

@Module({
  imports: [ListingsModule, ListingCategoriesModule],
  controllers: [UserAnalyticsController],
  providers: [UserAnalyticsService],
})
export class UserAnalyticsModule {}
