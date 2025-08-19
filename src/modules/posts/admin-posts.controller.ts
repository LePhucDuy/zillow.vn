import { UserRole } from '@/shared/enums/user.enum';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Roles } from '../shared/constant/meta-data';
import { CreatePostDto } from './dto/create-post.dto';
import { FiltersPostPaginateDto } from './dto/filters-post-paginate.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { PostsService } from './posts.service';

@Controller({
  version: '1',
  path: 'admin/posts',
})
@ApiTags('[ADMIN] Posts')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.MODERATOR)
export class AdminPostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post()
  create(@Body() input: CreatePostDto) {
    return this.postsService.create(input);
  }

  @Get()
  findAll(@Query() paginationQuery: FiltersPostPaginateDto) {
    // paginationQuery.perPage = 1;
    return this.postsService.paginate(paginationQuery);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.postsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() input: UpdatePostDto) {
    return this.postsService.update(+id, input);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.postsService.remove(+id);
  }
}
