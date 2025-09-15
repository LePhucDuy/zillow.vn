import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ListingDocumentsModule } from '../listing-documents/listing-documents.module';
import { PropertiesModule } from '../properties/properties.module';
import { UpdateListingHistoriesModule } from '../update-listing-histories/update-listing-histories.module';
import { ListingEntity } from './entities/listing.entity';
import { ListingsAdminController } from './listings.admin.controller';
import { ListingsController } from './listings.controller';
import { ListingsService } from './listings.service';
import { ListingMediaModule } from '../listing-media/listing-media.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([ListingEntity]),
    PropertiesModule,
    forwardRef(() => ListingMediaModule),
    forwardRef(() => ListingDocumentsModule),
    UpdateListingHistoriesModule,
  ],
  controllers: [ListingsController, ListingsAdminController],
  providers: [ListingsService],
  exports: [ListingsService],
})
export class ListingsModule {}
