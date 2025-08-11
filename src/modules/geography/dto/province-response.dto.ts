import { BaseResponseDto } from 'src/core/interfaces/base.dto';
import { IProvinceModel } from 'src/shared/interfaces/geographic.model';

export type IProvinceResponseDto = Partial<IProvinceModel>;

export class ProvinceResponseDto
  extends BaseResponseDto
  implements IProvinceResponseDto {}
