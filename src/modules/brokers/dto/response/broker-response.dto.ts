import { BaseResponseDto } from '@/core/interfaces/base.dto';
import { BrokerProfileResponseDto } from '@/modules/broker-profiles/dto/response/broker-profile-response.dto';
import { BrokerType } from '@/shared/enums/broker-type.enum';
import { Status } from '@/shared/enums/status.enum';
import { Exclude, Expose, Type } from 'class-transformer';
import type { IBrokerProfileResponseDto } from '@/modules/broker-profiles/dto/response/broker-profile-response.dto';
import { UserBrokerResponseDto } from '@/modules/users/dto/response/user-response.dto';
import type { IUserResponseDto } from '@/modules/users/dto/response/user-response.dto';
('typeorm');

export interface IBrokerResponseDto {
  id?: number;
  brokerType?: BrokerType;
  verificationStatus?: string;
  rating?: number;
  companyName?: string;
  businessLicenseUrl?: string;
  ekybStatus?: Status;
  rejectedReason?: string;
  isPublic?: boolean;
  user?: IUserResponseDto;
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
  @Expose() rating?: number;
  @Expose()
  @Type(() => UserBrokerResponseDto)
  user?: IUserResponseDto;
}
