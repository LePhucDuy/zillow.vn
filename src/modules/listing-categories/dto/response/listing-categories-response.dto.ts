import { BaseResponseDto } from '@/core/interfaces/base.dto';
import { Exclude, Expose } from 'class-transformer';
import { PaginationResult } from '@/modules/shared/interface/pagination-result.interface';
import { LandTransactionType } from '@/shared/enums/land-transaction-type.enum';

export interface IListingCategoryResponseDto {
  id?: number;
  name?: string;
  slug?: string;
  description?: string;
  type?: LandTransactionType;
}

export class ListingCategoryResponseDto
  extends BaseResponseDto
  implements IListingCategoryResponseDto
{
  id?: number;
  name?: string;
  slug?: string;
  description?: string;
  type?: LandTransactionType;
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
  type?: LandTransactionType;
}

export class ListingCategoryPaginationResponseDto
  implements Partial<PaginationResult<ListingCategoryListResponseDto>> {}
