// property-owner-response.dto.ts
import { BaseResponseDto } from '@/core/interfaces/base.dto';
import { Exclude, Expose, Transform } from 'class-transformer';

export interface IPropertyOwnerResponseDto {
  id?: number;
  fullName?: string;
  cccd?: string;
  phone?: string;
  createdAt?: Date;
  ownershipStartDate?: Date;
  ownershipEndDate?: Date;
}

@Exclude()
export class PropertyOwnerResponseDto
  extends BaseResponseDto
  implements IPropertyOwnerResponseDto
{
  @Expose() id?: number;
  @Expose() fullName?: string;
  @Expose() cccd?: string;
  @Expose() phone?: string;
  @Expose() createdAt?: Date;
  @Expose() ownershipStartDate?: Date;
  @Expose() ownershipEndDate?: Date;
}

@Exclude()
export class PropertyOwnerListResponseDto
  extends BaseResponseDto
  implements IPropertyOwnerResponseDto
{
  @Expose() id?: number;
  @Expose() fullName?: string;
  @Expose() cccd?: string;
  @Expose()
  @Transform(({ value }) => {
    if (!value) return value;
    if (value.length <= 3) return value;
    return value.slice(0, -3) + '***';
  })
  phone?: string;
  @Expose() createdAt?: Date;
  @Expose() ownershipStartDate?: Date;
  @Expose() ownershipEndDate?: Date;
}
