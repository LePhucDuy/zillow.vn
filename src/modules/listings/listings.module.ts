import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ListingDocumentsModule } from '../listing-documents/listing-documents.module';
import { ListingMediaModule } from '../listing-media/listing-media.module';
import { ListingSnapshotsModule } from '../listing-snapshots/listing-snapshots.module';
import { PropertiesModule } from '../properties/properties.module';
import { PropertyOwnerPropertyEntity } from '../property-owners/entities/property-owner-properties.entity';
import { PropertyOwnersModule } from '../property-owners/property-owners.module';
import { ListingEntity } from './entities/listing.entity';
import { ListingsAnalyticsController } from './listings-analytics.controller';
import { ListingsAnalyticsService } from './listings-analytics.service';
import { ListingsAdminController } from './listings.admin.controller';
import { ListingsController } from './listings.controller';
import { ListingsService } from './listings.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([ListingEntity, PropertyOwnerPropertyEntity]),
    PropertiesModule,
    forwardRef(() => ListingMediaModule),
    forwardRef(() => ListingDocumentsModule),
    ListingSnapshotsModule,
    PropertyOwnersModule,
  ],
  controllers: [
    ListingsController,
    ListingsAdminController,
    ListingsAnalyticsController,
  ],
  providers: [ListingsService, ListingsAnalyticsService],
  exports: [ListingsService, ListingsAnalyticsService],
})
export class ListingsModule {}
