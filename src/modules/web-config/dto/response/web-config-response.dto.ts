import { BaseResponseDto } from '@/core/interfaces/base.dto';

export interface IWebConfigResponseDto {
  id?: number;
  contact_info?: any;
  store?: any;
  social?: any;
}

export class WebConfigResponseDto
  extends BaseResponseDto
  implements IWebConfigResponseDto {}
