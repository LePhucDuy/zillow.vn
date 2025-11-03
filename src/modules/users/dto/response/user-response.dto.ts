import { BaseResponseDto } from '@/core/interfaces/base.dto';
import {
  BrokerResponseDto,
  IBrokerResponseDto,
} from '@/modules/brokers/dto/response/broker-response.dto';
import {
  IProvinceResponseDto,
  ProvinceResponseDto,
} from '@/modules/geography/dto/province-response.dto';
import {
  IWardResponseDto,
  WardResponseDto,
} from '@/modules/geography/dto/ward-response.dto';
import { PointWalletResponseDto } from '@/modules/point-wallets/dto/reponse/point-wallet-response.dto';
import { BrokerStatus } from '@/shared/enums/broker-status.enum';
import { Gender } from '@/shared/enums/gender.enum';
import { Status } from '@/shared/enums/status.enum';
import { UserRole } from '@/shared/enums/user.enum';
import { Exclude, Expose, Transform } from 'class-transformer';

export interface IUserResponseDto {
  id?: number;
  fullName?: string;
  citizenId?: string;
  citizenIdIssueDate?: string;
  citizenIdIssuePlace?: string;
  password?: string;
  gender?: Gender;
  dateOfBirth?: Date;
  email?: string;
  phone?: string;
  address?: string;
  role?: UserRole;
  provinceCode?: string;
  province?: IProvinceResponseDto;
  wardCode?: string;
  ward?: IWardResponseDto;
  ekycStatus?: Status;
  vneid?: Status;
  isBroker?: boolean;
  avatar?: string;
  avatarUrl?: string | null;
  broker?: IBrokerResponseDto;
  pointWallet?: PointWalletResponseDto;
}

export class UserResponseDto
  extends BaseResponseDto
  implements IUserResponseDto {}

@Exclude()
export class UserWithoutPassResponseDto
  extends BaseResponseDto
  implements IUserResponseDto
{
  @Expose()
  id?: number;
  @Expose()
  fullName?: string;
  @Expose()
  citizenId?: string;
  @Expose()
  citizenIdIssueDate?: string;
  @Expose()
  citizenIdIssuePlace?: string;
  @Expose()
  gender?: Gender;
  @Expose()
  dateOfBirth?: Date;
  @Expose()
  email?: string;
  @Expose()
  @Transform(({ value }) => {
    if (!value) return value;
    if (value.length <= 3) return value;
    return value.slice(0, -3) + '***';
  })
  phone?: string;
  @Expose()
  address?: string;
  @Expose()
  role?: UserRole;
  @Expose()
  provinceCode?: string;
  @Expose()
  province?: ProvinceResponseDto;
  @Expose()
  wardCode?: string;
  @Expose()
  ward?: WardResponseDto;
  @Expose()
  ekycStatus?: Status;
  @Expose()
  brokerStatus: BrokerStatus;
  @Expose()
  vneid?: Status;
  @Expose()
  isBroker?: boolean;
  @Expose()
  avatar?: string;
  @Expose()
  avatarUrl?: string | null;
  @Expose()
  broker?: BrokerResponseDto;
  @Expose()
  pointWallet?: PointWalletResponseDto;
}

@Exclude()
export class UserBasicDetailResponseDto
  extends BaseResponseDto
  implements IUserResponseDto
{
  @Expose()
  id?: number;
  @Expose()
  fullName?: string;
  @Expose()
  email?: string;
  @Expose()
  @Transform(({ value }) => {
    if (!value) return value;
    if (value.length <= 3) return value;
    return value.slice(0, -3) + '***';
  })
  phone?: string;
  @Expose()
  address?: string;
  @Expose()
  avatarUrl?: string;
}

@Exclude()
export class UserBrokerResponseDto
  extends BaseResponseDto
  implements IUserResponseDto
{
  @Expose() id: number;
  @Expose() fullName: string;
  @Expose() avatarUrl?: string;
  @Expose()
  @Transform(({ value }) => {
    if (!value) return value;
    if (value.length <= 3) return value;
    return value.slice(0, -3) + '***';
  })
  phone: string;

  @Expose()
  province?: ProvinceResponseDto;

  @Expose()
  broker?: BrokerResponseDto;
}

@Exclude()
export class UserBrokerDetailResponseDto
  extends BaseResponseDto
  implements IUserResponseDto
{
  @Expose() id: number;
  @Expose() fullName: string;
  @Expose()
  @Transform(({ value }) => {
    if (!value) return value;
    if (value.length <= 3) return value;
    return value.slice(0, -3) + '***';
  })
  phone: string;

  @Expose()
  address?: string;

  @Expose()
  avatarUrl?: string;

  @Expose()
  province?: ProvinceResponseDto;

  @Expose()
  broker?: BrokerResponseDto;
}
