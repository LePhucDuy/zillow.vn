import { ListingCategoryResponseDto } from '@/modules/listing-categories/dto/response/listing-categories-response.dto';

export class CountListingsCategoryResponseDto {
  category: ListingCategoryResponseDto;
  total: number;
}
