import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ListingsModule } from '../listings/listings.module';
import { ListingMediaEntity } from './entities/listing-media.entity';
import { ListingRemovedListener } from './listeners/listing-removed.listener';
import { ListingMediaFilesService } from './listing-media-files.service';
import { ListingMediaController } from './listing-media.controller';
import { ListingMediasService } from './listing-media.service';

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
