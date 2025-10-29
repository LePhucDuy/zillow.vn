import { BaseResponseDto } from '@/core/interfaces/base.dto';
import { IBrokerResponseDto } from '@/modules/brokers/dto/response/broker-response.dto';

export interface IBrokerFavoriteResponse {
  id?: number;
  createdAt?: Date;
  broker?: IBrokerResponseDto;
}

export class BrokerFavoriteResponseDto
  extends BaseResponseDto
  implements IBrokerFavoriteResponse {}
