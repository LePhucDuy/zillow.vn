import { BaseResponseDto } from '@/core/interfaces/base.dto';
import { BrokerType } from '@/shared/enums/broker-type.enum';
import { Status } from '@/shared/enums/status.enum';
('typeorm');

export interface IBrokerResponseDto {
  id?: number;
  brokerType?: BrokerType;
  verificationStatus?: string;
  rating?: number;
  companyName?: string;
  businessLicenseUrl?: string;
  ekybStatus?: Status;
}
export class BrokerResponseDto
  extends BaseResponseDto
  implements IBrokerResponseDto {}
