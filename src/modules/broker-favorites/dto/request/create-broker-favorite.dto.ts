import { ApiProperty } from '@nestjs/swagger';
import { IsInt } from 'class-validator';

export class CreateBrokerFavoriteDto {
  @IsInt()
  @ApiProperty()
  brokerId: number;
}
