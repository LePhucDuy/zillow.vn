import { BaseResponseDto } from '@/core/interfaces/base.dto';
import { Exclude, Expose, Type } from 'class-transformer';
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
  location?: { type: 'Point'; coordinates: number[] };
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

export class PropertyResponseDto
  extends BaseResponseDto
  implements IPropertyResponseDto
{
  id?: number;
  propertyTypeId?: number;
  uniqueIdentifier?: string;
  title?: string;
  slug?: string;
  description?: string;
  area?: number;
  address?: string;
  location?: { type: 'Point'; coordinates: number[] };
  direction?: PropertyDirection;
  numberOfFloors?: number;
  numberOfBedrooms?: number;
  numberOfBathrooms?: number;
  legalStatus?: string;
  qrLink?: string;
  status?: PropertyStatus;
  createdAt?: Date;
  updatedAt?: Date;

  @Type(() => PropertyTypeResponseDto)
  propertyType?: IPropertyTypeResponseDto;

  @Type(() => ProvinceResponseDto)
  province?: IProvinceResponseDto;

  @Type(() => WardResponseDto)
  ward?: IWardResponseDto;

  @Type(() => PropertyOwnerResponseDto)
  owners?: IPropertyOwnerResponseDto[];
}

@Exclude()
export class PropertyBasicDetailResponseDto
  extends BaseResponseDto
  implements IPropertyResponseDto
{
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
  province?: IProvinceResponseDto;
  @Expose()
  ward?: IWardResponseDto;
}

@Exclude()
export class PropertyDetailResponseDto
  extends BaseResponseDto
  implements IPropertyResponseDto
{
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
  location?: { type: 'Point'; coordinates: number[] };
  @Expose()
  direction?: PropertyDirection;
  @Expose()
  province?: IProvinceResponseDto;
  @Expose()
  ward?: IWardResponseDto;
  @Expose()
  numberOfFloors?: number;
  @Expose()
  numberOfBedrooms?: number;
  @Expose()
  numberOfBathrooms?: number;
  @Expose()
  owners?: IPropertyOwnerResponseDto[];
}

export class PropertyListResponseDto
  extends BaseResponseDto
  implements IPropertyResponseDto {}

export class PropertyPaginationResponseDto
  implements Partial<PaginationResult<PropertyListResponseDto>> {}
