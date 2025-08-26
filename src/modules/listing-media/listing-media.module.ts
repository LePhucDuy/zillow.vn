import { forwardRef, Module } from '@nestjs/common';
import { ListingMediasService } from './listing-media.service';
import { ListingMediaController } from './listing-media.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ListingMediaEntity } from './entities/listing-media.entity';
import { ListingMediaFilesService } from './listing-media-files.service';
import { ListingsModule } from '../listings/listings.module';
import { ListingRemovedListener } from './listeners/listing-removed.listener';

@Module({
  imports: [
    TypeOrmModule.forFeature([ListingMediaEntity]),
    forwardRef(() => ListingsModule),
  ],
  controllers: [ListingMediaController],
  providers: [
    ListingMediasService,
    ListingMediaFilesService,
    ListingRemovedListener,
  ],
  exports: [ListingMediasService, ListingMediaFilesService],
})
export class ListingMediaModule {}
