// properties-response.dto.ts
import { BaseResponseDto } from '@/core/interfaces/base.dto';
import { Exclude, Expose, Transform, Type } from 'class-transformer';
import { PropertyDirection } from '@/shared/enums/property-direction.enum';
import { PropertyStatus } from '@/shared/enums/property-status.enum';
import { LegalDocumentStatus } from '@/shared/enums/legal-document-status.enum';
import { ProvinceResponseDto } from '@/modules/geography/dto/province-response.dto';
import { WardResponseDto } from '@/modules/geography/dto/ward-response.dto';
import {
  PropertyOwnerResponseDto,
  IPropertyOwnerResponseDto,
  PropertyOwnerListResponseDto,
} from '@/modules/property-owners/dto/response/property-owner-response.dto';
import { LocationResponseDto } from './location-response.dto';
import type { PaginationResult } from '@/modules/shared/interface/pagination-result.interface';

export interface IPropertyResponseDto {
  id?: number;
  uniqueIdentifier?: string;
  title?: string;
  slug?: string;
  description?: string;
  area?: number;
  address?: string;
  provinceCode?: string;
  wardCode?: string;
  location?: LocationResponseDto;
  multiPolygon?: any;
  direction?: PropertyDirection;
  numberOfFloors?: number;
  numberOfBedrooms?: number;
  numberOfBathrooms?: number;
  legalStatus?: LegalDocumentStatus;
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
  @Expose()
  @Expose()
  @Transform(({ value }) => {
    if (!value) return value;
    return value.split('_')[1] ?? value;
  })
  uniqueIdentifier?: string;
  @Expose() title?: string;
  @Expose() slug?: string;
  @Expose() description?: string;
  @Expose() area?: number;
  @Expose() address?: string;
  @Expose() direction?: PropertyDirection;
  @Expose() numberOfFloors?: number;
  @Expose() numberOfBedrooms?: number;
  @Expose() numberOfBathrooms?: number;
  @Expose() legalStatus?: LegalDocumentStatus;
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
  @Expose() id?: number;
  @Expose() title?: string;
  @Expose() slug?: string;
  @Expose() area?: number;
  @Expose() address?: string;

  @Expose()
  @Transform(
    ({ value }) =>
      value?.coordinates
        ? { lat: value.coordinates[1], lng: value.coordinates[0] }
        : null,
    { toClassOnly: true },
  )
  location?: LocationResponseDto;

  @Expose() multiPolygon?: any;

  @Expose() direction?: PropertyDirection;

  @Expose()
  @Type(() => PropertyOwnerResponseDto)
  owners?: PropertyOwnerResponseDto[];
}

/**
 * For detail page
 */
@Exclude()
export class PropertyDetailResponseDto
  extends BaseResponseDto
  implements IPropertyResponseDto
{
  @Expose() id?: number;
  @Expose()
  @Expose()
  @Transform(({ value }) => {
    if (!value) return value;
    return value.split('_')[1] ?? value;
  })
  uniqueIdentifier?: string;
  @Expose() title?: string;
  @Expose() slug?: string;
  @Expose() description?: string;
  @Expose() area?: number;
  @Expose() address?: string;

  @Expose()
  @Transform(
    ({ value }) =>
      value?.coordinates
        ? { lat: value.coordinates[1], lng: value.coordinates[0] }
        : null,
    { toClassOnly: true },
  )
  location?: LocationResponseDto;

  @Expose() multiPolygon?: any;
  @Expose() direction?: PropertyDirection;
  @Expose() numberOfFloors?: number;
  @Expose() numberOfBedrooms?: number;
  @Expose() numberOfBathrooms?: number;
  @Expose() legalStatus?: LegalDocumentStatus;
  @Expose() status?: PropertyStatus;
  @Expose() provinceCode?: string;
  @Expose() wardCode?: string;
  @Expose() createdAt?: Date;
  @Expose() updatedAt?: Date;

  @Expose()
  @Type(() => PropertyOwnerListResponseDto)
  owners?: PropertyOwnerResponseDto[];
}

@Exclude()
export class PublicPropertyDetailResponseDto
  extends BaseResponseDto
  implements IPropertyResponseDto
{
  @Expose() id?: number;
  @Expose()
  @Expose()
  @Transform(({ value }) => {
    if (!value) return value;
    return value.split('_')[1] ?? value;
  })
  uniqueIdentifier?: string;
  @Expose() title?: string;
  @Expose() slug?: string;
  @Expose() description?: string;
  @Expose() area?: number;
  @Expose() address?: string;

  @Expose()
  @Transform(
    ({ value }) =>
      value?.coordinates
        ? { lat: value.coordinates[1], lng: value.coordinates[0] }
        : null,
    { toClassOnly: true },
  )
  location?: LocationResponseDto;

  @Expose() multiPolygon?: any;
  @Expose() direction?: PropertyDirection;
  @Expose() numberOfFloors?: number;
  @Expose() numberOfBedrooms?: number;
  @Expose() numberOfBathrooms?: number;
  @Expose() legalStatus?: LegalDocumentStatus;
  @Expose() status?: PropertyStatus;
  @Expose() provinceCode?: string;
  @Expose() wardCode?: string;
  @Expose() createdAt?: Date;
  @Expose() updatedAt?: Date;

  @Expose()
  @Type(() => PropertyOwnerResponseDto)
  owners?: PropertyOwnerResponseDto[];
}

/**
 * For pagination result
 */
export class PropertyListResponseDto
  extends BaseResponseDto
  implements IPropertyResponseDto {}

export class PropertyPaginationResponseDto
  implements Partial<PaginationResult<PropertyListResponseDto>> {}
