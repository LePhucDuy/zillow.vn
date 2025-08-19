import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PostCategoriesService } from './post-categories.service';

@Controller({
  version: '1',
  path: 'post-categories',
})
@ApiTags('[PUBLIC] Post categories')
export class PostCategoriesController {
  constructor(private readonly postCategoriesService: PostCategoriesService) {}

  @Get()
  findAll() {
    return this.postCategoriesService.findAll();
  }
}
