import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, Max, Min } from 'class-validator';

export class UpdateBrokerRatingDto {
  @ApiProperty({ type: 'number', format: 'float', minimum: 0, maximum: 5 })
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(5)
  rating: number;
}
