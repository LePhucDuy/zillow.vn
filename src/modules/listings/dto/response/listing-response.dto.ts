import { BaseResponseDto } from '@/core/interfaces/base.dto';
import type { IListingCategoryResponseDto } from '@/modules/listing-categories/dto/response/listing-categories-response.dto';
import {
  ListingCategoryListResponseDto,
  ListingCategoryResponseDto,
} from '@/modules/listing-categories/dto/response/listing-categories-response.dto';
import {
  IListingDocumentResponseDto,
  ListingDocumentResponseDto,
} from '@/modules/listing-documents/dto/response/listing-documents-response.dto';
import {
  IListingMediaResponseDto,
  ListingMediaListResponseDto,
  ListingMediaResponseDto,
} from '@/modules/listing-media/dto/response/listing-media-response.dto';
import {
  IListingSnapshotResponseDto,
  ListingSnapshotResponseDto,
} from '@/modules/listing-snapshots/dto/response/listing-snapshot-response.dto';
import type { IPropertyResponseDto } from '@/modules/properties/dto/response/properties-response.dto';
import {
  PropertyBasicDetailResponseDto,
  PropertyDetailResponseDto,
  PropertyResponseDto,
  PublicPropertyDetailResponseDto,
} from '@/modules/properties/dto/response/properties-response.dto';
import { PaginationResult } from '@/modules/shared/interface/pagination-result.interface';
import type { IUserResponseDto } from '@/modules/users/dto/response/user-response.dto';
import {
  UserBasicDetailResponseDto,
  UserBrokerResponseDto,
  UserResponseDto,
} from '@/modules/users/dto/response/user-response.dto';
import { ListerType } from '@/shared/enums/lister-type.enum';
import { ListingStatus } from '@/shared/enums/listing-status.enum';
import { ListingType } from '@/shared/enums/listing-type.enum';
import { Exclude, Expose, Type } from 'class-transformer';

export interface IListingResponseDto {
  id?: number;
  propertyId?: number;
  listerType?: ListerType;
  price?: number;
  priceUnit?: string;
  description?: string;
  tags?: string[];
  videoLinks?: string[];
  listingType?: ListingType;
  listingCategory?: IListingCategoryResponseDto;
  isFirstListing?: boolean;
  isFeatured?: boolean;
  status?: ListingStatus;
  rejectedReason?: string;
  expireAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;
  user?: IUserResponseDto;
  property?: IPropertyResponseDto;
  medias?: IListingMediaResponseDto[];
  documents?: IListingDocumentResponseDto[];
  updateHistories?: IListingSnapshotResponseDto[];
}

export class ListingResponseDto
  extends BaseResponseDto
  implements IListingResponseDto
{
  id?: number;
  propertyId?: number;
  listerType?: ListerType;
  price?: number;
  priceUnit?: string;
  description?: string;
  tags?: string[];
  videoLinks?: string[];
  listingType?: ListingType;
  isFirstListing?: boolean;
  isFeatured?: boolean;
  status?: ListingStatus;
  rejectedReason?: string;
  expireAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;

  @Type(() => ListingCategoryResponseDto)
  listingCategory?: IListingCategoryResponseDto;

  @Type(() => UserResponseDto)
  user?: IUserResponseDto;

  @Type(() => PropertyResponseDto)
  property?: IPropertyResponseDto;

  @Type(() => ListingMediaResponseDto)
  medias?: IListingMediaResponseDto[];

  @Type(() => ListingDocumentResponseDto)
  documents?: IListingDocumentResponseDto[];

  @Type(() => ListingSnapshotResponseDto)
  updateHistories?: IListingSnapshotResponseDto[];
}

@Exclude()
export class ListingListResponseDto
  extends BaseResponseDto
  implements IListingResponseDto
{
  @Expose()
  id?: number;

  @Expose()
  price?: number;

  @Expose()
  priceUnit?: string;

  @Expose()
  description?: string;

  @Expose()
  listingType?: ListingType;

  @Expose()
  listerType?: ListerType | undefined;

  @Expose()
  @Type(() => ListingCategoryListResponseDto)
  listingCategory?: IListingCategoryResponseDto;

  @Expose()
  isFeatured?: boolean;

  @Expose()
  createdAt?: Date;

  @Expose()
  updatedAt?: Date;

  @Expose()
  @Type(() => PropertyBasicDetailResponseDto)
  property?: IPropertyResponseDto;

  @Expose()
  @Type(() => ListingMediaListResponseDto)
  medias?: IListingMediaResponseDto[];

  @Expose()
  propertyData?: Record<string, any> | null;

  @Expose()
  @Type(() => UserBasicDetailResponseDto)
  user?: IUserResponseDto;

  @Expose()
  status?: ListingStatus;

  @Expose()
  rejectedReason?: string;
}

@Exclude()
export class ListingDetailResponseDto
  extends BaseResponseDto
  implements IListingResponseDto
{
  @Expose()
  id?: number;
  @Expose()
  price?: number;
  @Expose()
  priceUnit?: string;
  @Expose()
  listingType?: ListingType;
  @Expose()
  listerType?: ListerType | undefined;
  @Expose()
  @Type(() => ListingCategoryResponseDto)
  listingCategory?: IListingCategoryResponseDto;
  @Expose()
  isFeatured?: boolean;
  @Expose()
  expireAt?: Date;
  @Expose()
  createdAt?: Date;
  @Expose()
  description?: string;
  @Expose()
  videoLinks?: string[];
  @Expose()
  status?: ListingStatus;
  @Expose()
  @Type(() => UserBasicDetailResponseDto)
  user?: IUserResponseDto;
  @Expose()
  @Type(() => PropertyDetailResponseDto)
  property?: IPropertyResponseDto;
  @Expose()
  @Type(() => ListingMediaListResponseDto)
  medias?: IListingMediaResponseDto[];
  @Expose()
  @Type(() => ListingDocumentResponseDto)
  documents?: IListingDocumentResponseDto[];
}

@Exclude()
export class ListingHistoryResponseDto
  extends BaseResponseDto
  implements IListingResponseDto
{
  @Expose()
  id?: number;
  @Expose()
  price?: number;
  @Expose()
  priceUnit?: string;
  @Expose()
  @Type(() => UserBrokerResponseDto)
  user?: IUserResponseDto;
  @Expose()
  @Type(() => PropertyDetailResponseDto)
  property?: IPropertyResponseDto;
}

@Exclude()
export class ListingBrokerResponseDto
  extends BaseResponseDto
  implements IListingResponseDto
{
  @Expose()
  id?: number;
  @Expose()
  price?: number;
  @Expose()
  priceUnit?: string;
  @Expose()
  @Type(() => PropertyDetailResponseDto)
  property?: IPropertyResponseDto;
}

@Exclude()
export class PublicListingDetailResponseDto
  extends BaseResponseDto
  implements IListingResponseDto
{
  @Expose()
  id?: number;
  @Expose()
  price?: number;
  @Expose()
  priceUnit?: string;
  @Expose()
  listingType?: ListingType;
  @Expose()
  listerType?: ListerType | undefined;
  @Expose()
  @Type(() => ListingCategoryResponseDto)
  listingCategory?: IListingCategoryResponseDto;
  @Expose()
  isFeatured?: boolean;
  @Expose()
  expireAt?: Date;
  @Expose()
  createdAt?: Date;
  @Expose()
  description?: string;
  @Expose()
  videoLinks?: string[];
  @Expose()
  status?: ListingStatus;
  @Expose()
  @Type(() => UserBasicDetailResponseDto)
  user?: IUserResponseDto;
  @Expose()
  @Type(() => PublicPropertyDetailResponseDto)
  property?: IPropertyResponseDto;
  @Expose()
  @Type(() => ListingMediaListResponseDto)
  medias?: IListingMediaResponseDto[];
  @Expose()
  @Type(() => ListingDocumentResponseDto)
  documents?: IListingDocumentResponseDto[];
}

export class ListingPaginationResponseDto
  implements Partial<PaginationResult<ListingListResponseDto>> {}
