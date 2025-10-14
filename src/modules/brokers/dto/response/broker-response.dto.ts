import { BaseResponseDto } from '@/core/interfaces/base.dto';
import { BrokerType } from '@/shared/enums/broker-type.enum';
import { Status } from '@/shared/enums/status.enum';
import { Exclude, Expose } from 'class-transformer';
('typeorm');

export interface IBrokerResponseDto {
  id?: number;
  brokerType?: BrokerType;
  verificationStatus?: string;
  rating?: number;
  companyName?: string;
  businessLicenseUrl?: string;
  ekybStatus?: Status;
  rejectedReason: string;
}
@Exclude()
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
}
