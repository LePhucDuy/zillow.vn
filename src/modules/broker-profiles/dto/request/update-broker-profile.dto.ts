import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateBrokerProfileDto } from './create-broker-profile.dto';
import { Exclude } from 'class-transformer';
import { IsOptional } from 'class-validator';

export class UpdateBrokerProfileDto extends PartialType(
  CreateBrokerProfileDto,
) {
  @Exclude()
  brokerId?: number;
}
