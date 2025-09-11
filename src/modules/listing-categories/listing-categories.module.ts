import { Module } from '@nestjs/common';
import { ListingCategoriesService } from './listing-categories.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ListingCategoryEntity } from './entities/listing-category.entity';
import { ListingCategoriesController } from './listing-categories.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ListingCategoryEntity])],
  controllers: [ListingCategoriesController],
  providers: [ListingCategoriesService],
})
export class ListingCategoriesModule {}
