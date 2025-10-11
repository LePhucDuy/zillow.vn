import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class DetailMSIGeom {
  @ApiPropertyOptional({ example: 'Point' })
  @IsOptional()
  @IsString()
  type?: string;

  @ApiPropertyOptional({
    description: 'Coordinates [longitude, latitude]',
    example: [106.7009, 10.7769],
    type: [Number],
  })
  @IsOptional()
  coordinates?: number[];
}
