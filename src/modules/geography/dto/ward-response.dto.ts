import { BaseResponseDto } from 'src/core/interfaces/base.dto';
import { IWardModel } from 'src/shared/interfaces/geographic.model';

export type IWardResponseDto = Partial<IWardModel>;

export class WardResponseDto
  extends BaseResponseDto
  implements IWardResponseDto {}
