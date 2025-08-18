import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminPostCategoriesController } from './admin-post-categories.controller';
import { PostCategoryEntity } from './entities/post-category.entity';
import { PostCategoriesController } from './post-categories.controller';
import { PostCategoriesService } from './post-categories.service';

@Module({
  imports: [TypeOrmModule.forFeature([PostCategoryEntity])],
  controllers: [AdminPostCategoriesController, PostCategoriesController],
  providers: [PostCategoriesService],
})
export class PostCategoriesModule {}
