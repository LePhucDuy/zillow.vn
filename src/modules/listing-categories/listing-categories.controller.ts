import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Public } from '../shared/constant/meta-data';
import { CreateListingCategoryDto } from './dto/request/create-listing-category.dto';
import { UpdateListingCategoryDto } from './dto/request/update-listing-category.dto';
import { ListingCategoriesService } from './listing-categories.service';

@Controller({
  path: 'listing-categories',
  version: '1',
})
@ApiTags('Listing_Categories')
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
