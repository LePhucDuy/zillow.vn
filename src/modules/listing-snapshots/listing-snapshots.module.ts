import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ListingSnapshotEntity } from './entities/listing-snapshot.entity';
import { ListingSnapshotsController } from './listing-snapshots.controller';
import { ListingSnapshotsService } from './listing-snapshots.service';

@Module({
  imports: [TypeOrmModule.forFeature([ListingSnapshotEntity])],
  controllers: [ListingSnapshotsController],
  providers: [ListingSnapshotsService],
  exports: [ListingSnapshotsService],
})
export class ListingSnapshotsModule {}
