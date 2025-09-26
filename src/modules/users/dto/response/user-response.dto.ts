import { BaseResponseDto } from '@/core/interfaces/base.dto';
import {
  BrokerResponseDto,
  IBrokerResponseDto,
} from '@/modules/brokers/dto/response/broker-response.dto';
import { IProvinceResponseDto } from '@/modules/geography/dto/province-response.dto';
import { IWardResponseDto } from '@/modules/geography/dto/ward-response.dto';
import { Gender } from '@/shared/enums/gender.enum';
import { Status } from '@/shared/enums/status.enum';
import { UserRole } from '@/shared/enums/user.enum';
import { Exclude, Expose } from 'class-transformer';

export interface IUserResponseDto {
  id?: number;
  fullName?: string;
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
}

export class UserResponseDto
  extends BaseResponseDto
  implements IUserResponseDto {}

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
  phone?: string;
  @Expose()
  address?: string;
}

@Exclude()
export class UserBrokerResponseDto
  extends BaseResponseDto
  implements IUserResponseDto
{
  @Expose() id: number;
  @Expose() fullName: string;
  @Expose() phone: string;

  @Expose()
  broker?: BrokerResponseDto;
}
