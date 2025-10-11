import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ListingCategoryEntity } from './entities/listing-category.entity';
import { ListingCategoriesController } from './listing-categories.controller';
import { ListingCategoriesService } from './listing-categories.service';

@Module({
  imports: [TypeOrmModule.forFeature([ListingCategoryEntity])],
  controllers: [ListingCategoriesController],
  providers: [ListingCategoriesService],
  exports: [ListingCategoriesService],
})
export class ListingCategoriesModule {}
