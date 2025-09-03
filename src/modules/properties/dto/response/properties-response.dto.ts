import { BaseResponseDto } from '@/core/interfaces/base.dto';
import { Exclude, Expose, Transform, Type } from 'class-transformer';
import { PaginationResult } from '@/modules/shared/interface/pagination-result.interface';
import { PropertyDirection } from '@/shared/enums/property-direction.enum';
import { PropertyStatus } from '@/shared/enums/property-status.enum';
import type { IProvinceResponseDto } from '@/modules/geography/dto/province-response.dto';
import { ProvinceResponseDto } from '@/modules/geography/dto/province-response.dto';
import type { IWardResponseDto } from '@/modules/geography/dto/ward-response.dto';
import { WardResponseDto } from '@/modules/geography/dto/ward-response.dto';
import {
  PropertyOwnerResponseDto,
  type IPropertyOwnerResponseDto,
} from '@/modules/property-owners/dto/response/property-owner-response.dto';
import type { IPropertyTypeResponseDto } from '@/modules/property-types/dto/response/property-types-response.dto';
import { PropertyTypeResponseDto } from '@/modules/property-types/dto/response/property-types-response.dto';
import { LocationResponseDto } from './location-response.dto';

export interface IPropertyResponseDto {
  id?: number;
  propertyTypeId?: number;
  propertyType?: IPropertyTypeResponseDto;
  uniqueIdentifier?: string;
  title?: string;
  slug?: string;
  description?: string;
  area?: number;
  address?: string;
  province?: IProvinceResponseDto;
  ward?: IWardResponseDto;
  location?: LocationResponseDto;
  direction?: PropertyDirection;
  numberOfFloors?: number;
  numberOfBedrooms?: number;
  numberOfBathrooms?: number;
  legalStatus?: string;
  qrLink?: string;
  status?: PropertyStatus;
  createdAt?: Date;
  updatedAt?: Date;
  owners?: IPropertyOwnerResponseDto[];
}

/**
 * Full property response
 */
@Exclude()
export class PropertyResponseDto
  extends BaseResponseDto
  implements IPropertyResponseDto
{
  @Expose() id?: number;
  @Expose() propertyTypeId?: number;
  @Expose() uniqueIdentifier?: string;
  @Expose() title?: string;
  @Expose() slug?: string;
  @Expose() description?: string;
  @Expose() area?: number;
  @Expose() address?: string;
  @Expose() direction?: PropertyDirection;
  @Expose() numberOfFloors?: number;
  @Expose() numberOfBedrooms?: number;
  @Expose() numberOfBathrooms?: number;
  @Expose() legalStatus?: string;
  @Expose() qrLink?: string;
  @Expose() status?: PropertyStatus;
  @Expose() createdAt?: Date;
  @Expose() updatedAt?: Date;

  @Expose()
  @Transform(
    ({ value }) =>
      value?.coordinates
        ? { lat: value.coordinates[1], lng: value.coordinates[0] }
        : null,
    { toClassOnly: true },
  )
  location?: LocationResponseDto;

  @Expose()
  @Type(() => PropertyTypeResponseDto)
  propertyType?: PropertyTypeResponseDto;

  @Expose()
  @Type(() => ProvinceResponseDto)
  province?: ProvinceResponseDto;

  @Expose()
  @Type(() => WardResponseDto)
  ward?: WardResponseDto;

  @Expose()
  @Type(() => PropertyOwnerResponseDto)
  owners?: PropertyOwnerResponseDto[];
}

/**
 * For list with minimal info
 */
@Exclude()
export class PropertyBasicDetailResponseDto
  extends BaseResponseDto
  implements IPropertyResponseDto
{
  @Expose()
  id?: number;

  @Expose()
  propertyTypeId?: number;

  @Expose()
  uniqueIdentifier?: string;

  @Expose()
  title?: string;

  @Expose()
  slug?: string;

  @Expose()
  area?: number;

  @Expose()
  address?: string;

  @Expose()
  direction?: PropertyDirection;

  @Expose()
  @Type(() => ProvinceResponseDto)
  province?: IProvinceResponseDto;

  @Expose()
  @Type(() => WardResponseDto)
  ward?: IWardResponseDto;
}

/**
 * For detail page
 */
@Exclude()
export class PropertyDetailResponseDto
  extends BaseResponseDto
  implements IPropertyResponseDto
{
  @Expose()
  id?: number;

  @Expose()
  propertyTypeId?: number;

  @Expose()
  uniqueIdentifier?: string;

  @Expose()
  title?: string;

  @Expose()
  slug?: string;

  @Expose()
  description?: string;

  @Expose()
  area?: number;

  @Expose()
  address?: string;

  @Expose()
  @Transform(
    ({ value }) =>
      value?.coordinates
        ? { lat: value.coordinates[1], lng: value.coordinates[0] }
        : null,
    { toClassOnly: true },
  )
  location?: LocationResponseDto;

  @Expose()
  direction?: PropertyDirection;

  @Expose()
  numberOfFloors?: number;

  @Expose()
  numberOfBedrooms?: number;

  @Expose()
  numberOfBathrooms?: number;

  @Expose()
  legalStatus?: string;

  @Expose()
  status?: PropertyStatus;

  @Expose()
  @Type(() => ProvinceResponseDto)
  province?: IProvinceResponseDto;

  @Expose()
  @Type(() => WardResponseDto)
  ward?: IWardResponseDto;

  @Expose()
  @Type(() => PropertyOwnerResponseDto)
  owners?: IPropertyOwnerResponseDto[];
}

/**
 * For pagination result
 */
export class PropertyListResponseDto
  extends BaseResponseDto
  implements IPropertyResponseDto {}

export class PropertyPaginationResponseDto
  implements Partial<PaginationResult<PropertyListResponseDto>> {}
