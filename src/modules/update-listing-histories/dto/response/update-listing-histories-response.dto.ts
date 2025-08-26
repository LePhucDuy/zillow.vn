import { BaseResponseDto } from '@/core/interfaces/base.dto';
import { Exclude, Expose, Type } from 'class-transformer';
import { PaginationResult } from '@/modules/shared/interface/pagination-result.interface';
import type { IUserResponseDto } from '@/modules/users/dto/response/user-response.dto';
import { UserResponseDto } from '@/modules/users/dto/response/user-response.dto';
import type { IListingResponseDto } from '@/modules/listings/dto/response/listing-response.dto';
import { ListingResponseDto } from '@/modules/listings/dto/response/listing-response.dto';

export interface IUpdateListingHistoryResponseDto {
  id?: number;
  listingId?: number;
  updatedById?: number;
  updatedData?: any;
  createdAt?: Date;
  listing?: IListingResponseDto;
  updatedBy?: IUserResponseDto;
}

export class UpdateListingHistoryResponseDto
  extends BaseResponseDto
  implements IUpdateListingHistoryResponseDto
{
  id?: number;
  listingId?: number;
  updatedById?: number;
  updatedData?: any;
  createdAt?: Date;
  @Type(() => ListingResponseDto)
  listing?: ListingResponseDto;

  @Type(() => UserResponseDto)
  updatedBy?: IUserResponseDto;
}

@Exclude()
export class UpdateListingHistoryListResponseDto
  extends BaseResponseDto
  implements IUpdateListingHistoryResponseDto
{
  @Expose()
  id?: number;

  @Expose()
  updatedData?: any;

  @Expose()
  createdAt?: Date;

  @Expose()
  @Type(() => ListingResponseDto)
  listing?: IListingResponseDto;

  @Expose()
  @Type(() => UserResponseDto)
  updatedBy?: IUserResponseDto;
}

export class UpdateListingHistoryPaginationResponseDto
  implements Partial<PaginationResult<UpdateListingHistoryListResponseDto>> {}
