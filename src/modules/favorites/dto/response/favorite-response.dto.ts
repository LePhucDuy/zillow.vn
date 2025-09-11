import { BaseResponseDto } from '@/core/interfaces/base.dto';
import { IPropertyResponseDto } from '@/modules/properties/dto/response/properties-response.dto';

export interface IFavoriteResponse {
  id?: number;
  createdAt?: Date;
  property?: IPropertyResponseDto;
}

export class FavoriteResponseDto
  extends BaseResponseDto
  implements IFavoriteResponse {}
