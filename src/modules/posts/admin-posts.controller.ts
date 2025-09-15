import { UserRole } from '@/shared/enums/user.enum';
import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { plainToInstance } from 'class-transformer';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Roles } from '../shared/constant/meta-data';
import { CreatePostDto } from './dto/create-post.dto';
import { FiltersPostPaginateDto } from './dto/filters-post-paginate.dto';
import { PostCollectionResponseDto } from './dto/response/post-collection-response.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { PostsService } from './posts.service';
import { RolesGuard } from '../auth/guards/roles.guard';

@Controller({
  version: '1',
  path: 'admin/posts',
})
@ApiTags('[ADMIN] Posts')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.MODERATOR)
export class AdminPostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post()
  create(@Body() input: CreatePostDto) {
    return this.postsService.create(input);
  }

  @UseInterceptors(ClassSerializerInterceptor)
  @Get()
  async findAll(@Query() paginationQuery: FiltersPostPaginateDto) {
    // paginationQuery.perPage = 1;
    const data = await this.postsService.paginate(paginationQuery);

    const result = plainToInstance(PostCollectionResponseDto, data.result, {
      excludeExtraneousValues: true,
      enableImplicitConversion: true,
    });

    return {
      meta: data.meta,
      result,
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.postsService.findOne(+id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() input: UpdatePostDto) {
    return this.postsService.update(+id, input);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.postsService.remove(+id);
  }
}
