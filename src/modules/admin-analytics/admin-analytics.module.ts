import { Module } from '@nestjs/common';
import { ListingCategoriesModule } from '../listing-categories/listing-categories.module';
import { ListingsModule } from '../listings/listings.module';
import { PropertiesModule } from '../properties/properties.module';
import { UsersModule } from '../users/users.module';
import { AdminAnalyticsController } from './admin-analytics.controller';
import { AdminAnalyticsService } from './admin-analytics.service';

@Module({
  imports: [
    ListingsModule,
    PropertiesModule,
    UsersModule,
    ListingCategoriesModule,
  ],
  controllers: [AdminAnalyticsController],
  providers: [AdminAnalyticsService],
})
export class AdminAnalyticsModule {}
