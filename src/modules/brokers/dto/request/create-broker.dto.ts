import { BrokerType } from '@/shared/enums/broker-type.enum';
import { Status } from '@/shared/enums/status.enum';
import { IsEnum, IsNotEmpty, IsOptional, ValidateIf } from 'class-validator';

export class CreateBrokerDto {
  @IsEnum(BrokerType)
  brokerType: BrokerType;

  @IsOptional()
  rating?: number;

  @ValidateIf((o) => o.brokerType === BrokerType.ENTERPRISE)
  @IsNotEmpty({ message: 'Company name is required for Enterprise broker' })
  companyName?: string;

  @ValidateIf((o) => o.brokerType === BrokerType.ENTERPRISE)
  @IsNotEmpty({ message: 'Business license is required for Enterprise broker' })
  businessLicenseUrl?: string;

  @ValidateIf((o) => o.brokerType === BrokerType.ENTERPRISE)
  @IsEnum(Status)
  ekybStatus?: Status;

  @ValidateIf((o) => o.brokerType === BrokerType.ENTERPRISE)
  @IsNotEmpty({ message: 'Tax code is required for Enterprise broker' })
  taxCode?: string;

  @IsOptional()
  rejectedReason?: string;

  @IsOptional()
  address?: string;
}
