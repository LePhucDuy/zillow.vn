import { Module } from '@nestjs/common';
import { UpdateListingHistoriesService } from './update-listing-histories.service';
import { UpdateListingHistoriesController } from './update-listing-histories.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UpdateListingHistoryEntity } from './entities/update-listing-history.entity';

@Module({
  imports: [TypeOrmModule.forFeature([UpdateListingHistoryEntity])],
  controllers: [UpdateListingHistoriesController],
  providers: [UpdateListingHistoriesService],
  exports: [UpdateListingHistoriesService],
})
export class UpdateListingHistoriesModule {}
