import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PostCategoryEntity } from './entities/post-category.entity';
import { PostCategoriesController } from './post-categories.controller';
import { PostCategoriesService } from './post-categories.service';

@Module({
  imports: [TypeOrmModule.forFeature([PostCategoryEntity])],
  controllers: [PostCategoriesController],
  providers: [PostCategoriesService],
})
export class PostCategoriesModule {}
