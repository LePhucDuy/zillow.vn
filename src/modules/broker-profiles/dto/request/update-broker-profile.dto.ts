import { PartialType } from '@nestjs/swagger';
import { CreateBrokerProfileDto } from './create-broker-profile.dto';
import { Exclude } from 'class-transformer';

export class UpdateBrokerProfileDto extends PartialType(
  CreateBrokerProfileDto,
) {
  @Exclude()
  brokerId?: number;
}
