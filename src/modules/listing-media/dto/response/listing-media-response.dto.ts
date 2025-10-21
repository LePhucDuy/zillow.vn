import { BaseResponseDto } from '@/core/interfaces/base.dto';
import { Exclude, Expose } from 'class-transformer';
import { PaginationResult } from '@/modules/shared/interface/pagination-result.interface';

export interface IListingMediaResponseDto {
  id?: number;
  listingId?: number;
  type?: string;
  url?: string;
  originalName?: string;
  mimeType?: string;
  size?: number;
  isFeatured?: boolean;
}

export class ListingMediaResponseDto
  extends BaseResponseDto
  implements IListingMediaResponseDto
{
  id?: number;
  listingId?: number;
  type?: string;
  url?: string;
  originalName?: string;
  mimeType?: string;
  size?: number;
  isFeatured?: boolean;
}

@Exclude()
export class ListingMediaListResponseDto
  extends BaseResponseDto
  implements IListingMediaResponseDto
{
  @Expose()
  id?: number;

  @Expose()
  url?: string;

  @Expose()
  originalName?: string;

  @Expose()
  mimeType?: string;

  @Expose()
  isFeatured?: boolean;
}

export class ListingMediaPaginationResponseDto
  implements Partial<PaginationResult<ListingMediaListResponseDto>> {}
