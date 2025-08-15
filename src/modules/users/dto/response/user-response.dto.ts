import { BaseResponseDto } from '@/core/interfaces/base.dto';
import { IProvinceResponseDto } from '@/modules/geography/dto/province-response.dto';
import { IWardResponseDto } from '@/modules/geography/dto/ward-response.dto';
import { Gender } from '@/shared/enums/gender.enum';
import { Status } from '@/shared/enums/status.enum';
import { UserRole } from '@/shared/enums/user.enum';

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
}

export class UserResponseDto
  extends BaseResponseDto
  implements IUserResponseDto {}
