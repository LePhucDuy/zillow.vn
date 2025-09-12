import { BaseResponseDto } from '@/core/interfaces/base.dto';
import { Exclude, Expose } from 'class-transformer';
import { PaginationResult } from '@/modules/shared/interface/pagination-result.interface';
import { ListingCategoryType } from '@/shared/enums/listing-category-type';

export interface IListingCategoryResponseDto {
  id?: number;
  name?: string;
  slug?: string;
  description?: string;
  type?: ListingCategoryType;
}

export class ListingCategoryResponseDto
  extends BaseResponseDto
  implements IListingCategoryResponseDto
{
  id?: number;
  name?: string;
  slug?: string;
  description?: string;
  type?: ListingCategoryType;
}

@Exclude()
export class ListingCategoryListResponseDto
  extends BaseResponseDto
  implements IListingCategoryResponseDto
{
  @Expose()
  id?: number;

  @Expose()
  name?: string;

  @Expose()
  slug?: string;

  @Expose()
  type?: ListingCategoryType;
}

export class ListingCategoryPaginationResponseDto
  implements Partial<PaginationResult<ListingCategoryListResponseDto>> {}
