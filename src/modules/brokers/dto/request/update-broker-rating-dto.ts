import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Max, Min } from 'class-validator';

export class UpdateBrokerRatingDto {
  @ApiProperty()
  @IsInt()
  @Min(0)
  @Max(5)
  rating: number;
}
