import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ListingDocumentsModule } from '../listing-documents/listing-documents.module';
import { PropertiesModule } from '../properties/properties.module';
import { ListingEntity } from './entities/listing.entity';
import { ListingsAdminController } from './listings.admin.controller';
import { ListingsController } from './listings.controller';
import { ListingsService } from './listings.service';
import { ListingMediaModule } from '../listing-media/listing-media.module';
import { ListingSnapshotsModule } from '../listing-snapshots/listing-snapshots.module';
import { PropertyOwnersModule } from '../property-owners/property-owners.module';
import { PropertyOwnerPropertyEntity } from '../property-owners/entities/property-owner-properties.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([ListingEntity, PropertyOwnerPropertyEntity]),
    PropertiesModule,
    forwardRef(() => ListingMediaModule),
    forwardRef(() => ListingDocumentsModule),
    ListingSnapshotsModule,
    PropertyOwnersModule,
  ],
  controllers: [ListingsController, ListingsAdminController],
  providers: [ListingsService],
  exports: [ListingsService],
})
export class ListingsModule {}
