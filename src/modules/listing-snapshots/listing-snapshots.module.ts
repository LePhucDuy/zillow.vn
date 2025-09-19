import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ListingSnapshotEntity } from './entities/listing-snapshot.entity';
import { ListingSnapshotsController } from './listing-snapshots.controller';
import { ListingSnapshotsService } from './listing-snapshots.service';
import { ListingSnapshotsListener } from './listeners/listings-registered.listener';
import { ListingsUpdatedListener } from './listeners/listings-updated.listener';
import { ListingStatusListener } from './listeners/listings-status.listener';

@Module({
  imports: [TypeOrmModule.forFeature([ListingSnapshotEntity])],
  controllers: [ListingSnapshotsController],
  providers: [
    ListingSnapshotsService,
    ListingSnapshotsListener,
    ListingsUpdatedListener,
    ListingStatusListener,
  ],
  exports: [ListingSnapshotsService],
})
export class ListingSnapshotsModule {}
