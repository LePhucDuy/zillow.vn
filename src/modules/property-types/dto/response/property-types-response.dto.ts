import { BaseResponseDto } from '@/core/interfaces/base.dto';
import { Exclude, Expose } from 'class-transformer';
import { PaginationResult } from '@/modules/shared/interface/pagination-result.interface';
import { LandTransactionType } from '@/shared/enums/land-transaction-type.enum';

export interface IPropertyTypeResponseDto {
  id?: number;
  name?: string;
  slug?: string;
  description?: string;
  type?: LandTransactionType;
}

export class PropertyTypeResponseDto
  extends BaseResponseDto
  implements IPropertyTypeResponseDto
{
  id?: number;
  name?: string;
  slug?: string;
  description?: string;
  type?: LandTransactionType;
}

@Exclude()
export class PropertyTypeListResponseDto
  extends BaseResponseDto
  implements IPropertyTypeResponseDto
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

export class PropertyTypePaginationResponseDto
  implements Partial<PaginationResult<PropertyTypeListResponseDto>> {}
