import { BaseResponseDto } from '@/core/interfaces/base.dto';
import { Exclude, Expose, Type } from 'class-transformer';
import { PaginationResult } from '@/modules/shared/interface/pagination-result.interface';
import type { IListingResponseDto } from '@/modules/listings/dto/response/listing-response.dto';
import { ListingResponseDto } from '@/modules/listings/dto/response/listing-response.dto';

export interface IListingDocumentResponseDto {
  id?: number;
  listingId?: number;
  fileName?: string;
  fileType?: string;
  createdAt?: Date;
  listing?: IListingResponseDto;
}

export class ListingDocumentResponseDto
  extends BaseResponseDto
  implements IListingDocumentResponseDto
{
  id?: number;
  listingId?: number;
  fileName?: string;
  fileType?: string;
  createdAt?: Date;

  @Type(() => ListingResponseDto)
  listing?: IListingResponseDto;
}

@Exclude()
export class ListingDocumentListResponseDto
  extends BaseResponseDto
  implements IListingDocumentResponseDto
{
  @Expose()
  id?: number;

  @Expose()
  fileName?: string;

  @Expose()
  fileType?: string;

  @Expose()
  createdAt?: Date;

  @Expose()
  @Type(() => ListingResponseDto)
  listing?: IListingResponseDto;
}

export class ListingDocumentPaginationResponseDto
  implements Partial<PaginationResult<ListingDocumentListResponseDto>> {}
