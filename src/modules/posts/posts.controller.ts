import { PostStatus } from '@/shared/enums/post-status';
import {
  Controller,
  Get,
  NotFoundException,
  Param,
  ParseArrayPipe,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import { ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { Public } from '../shared/constant/meta-data';
import { FiltersPostPaginateDto } from './dto/filters-post-paginate.dto';
import { PostEntity } from './entities/post.entity';
import { PostsService } from './posts.service';

@Controller({
  version: '1',
  path: 'posts',
})
@ApiTags('[PUBLIC] Posts')
@Public()
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Get()
  async findAll(@Query() paginationQuery: FiltersPostPaginateDto) {
    return this.postsService.paginate({
      ...paginationQuery,
      status: PostStatus.PUBLISHED, // only fetch published posts for public users
    });
  }

  @Get(':id/related')
  @ApiParam({
    name: 'id',
    description: 'ID of the post to find related posts for',
    type: String,
  })
  @ApiQuery({
    name: 'tags',
    description: 'List of tags to filter posts by',
    type: [String],
    required: false,
  })
  async findRelated(
    @Param('id', ParseIntPipe) id: number,
    @Query(
      'tags',
      new ParseArrayPipe({ items: String, separator: ',', optional: true }),
    )
    tags: string[] = [],
  ) {
    return this.postsService.findByTags({
      id,
      tags,
      status: PostStatus.PUBLISHED,
    });
  }

  @Get(':id')
  @ApiParam({
    name: 'id',
    description: 'ID or slug of the post',
    type: String,
  })
  async findOne(@Param('id') id: string) {
    let post: PostEntity;

    if (isNaN(+id)) {
      post = await this.postsService.findOneBySlug(id);
    } else {
      post = await this.postsService.findOne(+id);
    }

    if (!post || post.status !== PostStatus.PUBLISHED) {
      throw new NotFoundException();
    }

    this.postsService.incrementViewCount(post.id);

    return post;
  }
}
