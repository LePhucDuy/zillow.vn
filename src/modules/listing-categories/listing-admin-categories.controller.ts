import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CountListingsCategoryResponseDto } from '../listings/dto/response/count-listings-category-response-dto';
import { Public } from '../shared/constant/meta-data';
import { ListingCategoriesService } from './listing-categories.service';

@Controller({
  path: 'admin/listing-categories',
  version: '1',
})
@ApiTags('Listing Categories')
@Public()
export class ListingAdminCategoriesController {
  constructor(
    private readonly ListingCategoryService: ListingCategoriesService,
  ) {}

  @Get('count-listings-category')
  async countListingCategory(): Promise<CountListingsCategoryResponseDto[]> {
    return await this.ListingCategoryService.countListingByCategory();
  }
}
