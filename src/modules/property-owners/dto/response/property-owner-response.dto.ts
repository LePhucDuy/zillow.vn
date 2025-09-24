// property-owner-response.dto.ts
import { BaseResponseDto } from '@/core/interfaces/base.dto';
import { Exclude, Expose } from 'class-transformer';

export interface IPropertyOwnerResponseDto {
  id?: number;
  fullName?: string;
  cccd?: string;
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
  @Expose() createdAt?: Date;
  @Expose() ownershipStartDate?: Date;
  @Expose() ownershipEndDate?: Date;
}
