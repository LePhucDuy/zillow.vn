import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ListingCategoriesService } from './listing-categories.service';
import { ApiTags } from '@nestjs/swagger';
import { Public } from '../shared/constant/meta-data';
import { CreateListingCategoryDto } from './dto/request/create-listing-category.dto';
import { UpdateListingCategoryDto } from './dto/request/update-listing-category.dto';

@Controller({
  path: 'listing-categories',
  version: '1',
})
@ApiTags('Listing Categories')
@Public()
export class ListingCategoriesController {
  constructor(
    private readonly ListingCategoryService: ListingCategoriesService,
  ) {}

  @Post()
  create(@Body() createListingCategoryDto: CreateListingCategoryDto) {
    return this.ListingCategoryService.create(createListingCategoryDto);
  }

  @Get()
  findAll() {
    return this.ListingCategoryService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ListingCategoryService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateListingCategoryDto: UpdateListingCategoryDto,
  ) {
    return this.ListingCategoryService.update(+id, updateListingCategoryDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.ListingCategoryService.remove(+id);
  }
}
