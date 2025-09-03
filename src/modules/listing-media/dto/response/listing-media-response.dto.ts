import { BaseResponseDto } from '@/core/interfaces/base.dto';
import { Exclude, Expose, Type } from 'class-transformer';
import { PaginationResult } from '@/modules/shared/interface/pagination-result.interface';
import {
  IListingResponseDto,
  ListingResponseDto,
} from '@/modules/listings/dto/response/listing-response.dto';

export interface IListingMediaResponseDto {
  id?: number;
  listingId?: number;
  type?: string;
  url?: string;
  originalName?: string;
  mimeType?: string;
  size?: number;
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
}

export class ListingMediaPaginationResponseDto
  implements Partial<PaginationResult<ListingMediaListResponseDto>> {}
