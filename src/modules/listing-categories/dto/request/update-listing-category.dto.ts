import { PartialType } from '@nestjs/swagger';
import { CreateListingCategoryDto } from './create-listing-category.dto';

export class UpdateListingCategoryDto extends PartialType(
  CreateListingCategoryDto,
) {}
