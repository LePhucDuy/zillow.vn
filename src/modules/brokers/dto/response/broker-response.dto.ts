import { BaseResponseDto } from '@/core/interfaces/base.dto';
import type { IBrokerProfileResponseDto } from '@/modules/broker-profiles/dto/response/broker-profile-response.dto';
import { BrokerProfileResponseDto } from '@/modules/broker-profiles/dto/response/broker-profile-response.dto';
import type { IUserResponseDto } from '@/modules/users/dto/response/user-response.dto';
import {
  UserBrokerDetailResponseDto,
  UserBrokerResponseDto,
} from '@/modules/users/dto/response/user-response.dto';
import { BrokerType } from '@/shared/enums/broker-type.enum';
import { Status } from '@/shared/enums/status.enum';
import { Exclude, Expose, Type } from 'class-transformer';

export interface IBrokerResponseDto {
  id?: number;
  brokerType?: BrokerType;
  verificationStatus?: string;
  rating?: number;
  companyName?: string;
  address?: string;
  businessLicenseUrl?: string;
  taxCode?: string;
  ekybStatus?: Status;
  rejectedReason?: string;
  isPublic?: boolean;
  slug?: string;
  user?: IUserResponseDto;
  brokerProfile?: IBrokerProfileResponseDto;
}
export class BrokerResponseDto
  extends BaseResponseDto
  implements IBrokerResponseDto
{
  @Expose() id?: number;
  @Expose() brokerType?: BrokerType;
  @Expose() verificationStatus?: string;
  @Expose() rating?: number;
  @Expose() companyName?: string;
  @Expose() businessLicenseUrl?: string;
  @Expose() ekybStatus?: Status;
  @Expose() rejectedReason: string;
  @Expose() isPublic?: boolean;
  @Expose() slug?: string;
  @Expose()
  @Type(() => BrokerProfileResponseDto)
  brokerProfile?: IBrokerProfileResponseDto;
}

@Exclude()
export class BrokerListResponseDto
  extends BaseResponseDto
  implements IBrokerResponseDto
{
  @Expose() id?: number;
  @Expose() isPublic?: boolean;
  @Expose() brokerType?: BrokerType;
  @Expose() companyName?: string;
  @Expose() rating?: number;
  @Expose() slug?: string;
  @Expose()
  @Type(() => UserBrokerResponseDto)
  user?: IUserResponseDto;
}

@Exclude()
export class BrokerDetailResponseDto
  extends BaseResponseDto
  implements IBrokerResponseDto
{
  @Expose() id?: number;
  @Expose() brokerType?: BrokerType;
  @Expose() companyName?: string;
  @Expose() address?: string;
  @Expose() isPublic?: boolean;
  @Expose() rating?: number;
  @Expose() slug?: string;
  @Expose() taxCode?: string;
  @Expose() ekybStatus?: Status;
  @Expose() rejectedReason: string;
  @Expose()
  @Type(() => UserBrokerDetailResponseDto)
  user?: IUserResponseDto;
  @Expose()
  @Type(() => BrokerProfileResponseDto)
  brokerProfile?: IBrokerProfileResponseDto;
}
