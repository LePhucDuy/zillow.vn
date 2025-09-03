import { BaseResponseDto } from '@/core/interfaces/base.dto';
import { Exclude, Expose, Type } from 'class-transformer';
import { PaginationResult } from '@/modules/shared/interface/pagination-result.interface';
import {
  IPropertyResponseDto,
  PropertyResponseDto,
} from '@/modules/properties/dto/response/properties-response.dto';

export interface IPropertyOwnerResponseDto {
  id?: number;
  property?: IPropertyResponseDto;
  ownershipStartDate?: Date;
  ownershipEndDate?: Date;
  cccd?: string;
  fullName?: string;
  createdAt?: Date;
}

export class PropertyOwnerResponseDto
  extends BaseResponseDto
  implements IPropertyOwnerResponseDto
{
  id?: number;
  ownershipStartDate?: Date;
  ownershipEndDate?: Date;
  cccd?: string;
  fullName?: string;
  createdAt?: Date;

  @Type(() => PropertyResponseDto)
  property?: PropertyResponseDto;
}

@Exclude()
export class PropertyOwnerListResponseDto
  extends BaseResponseDto
  implements IPropertyOwnerResponseDto
{
  @Expose()
  id?: number;

  @Expose()
  ownershipStartDate?: Date;

  @Expose()
  ownershipEndDate?: Date;

  @Expose()
  cccd?: string;

  @Expose()
  fullName?: string;

  @Expose()
  createdAt?: Date;

  @Expose()
  @Type(() => PropertyResponseDto)
  property?: PropertyResponseDto;
}

export class PropertyOwnerPaginationResponseDto
  implements Partial<PaginationResult<PropertyOwnerListResponseDto>> {}
