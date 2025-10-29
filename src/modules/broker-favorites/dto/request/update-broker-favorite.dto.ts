import { PartialType } from '@nestjs/swagger';
import { CreateBrokerFavoriteDto } from './create-broker-favorite.dto';

export class UpdateBrokerFavoriteDto extends PartialType(
  CreateBrokerFavoriteDto,
) {}
