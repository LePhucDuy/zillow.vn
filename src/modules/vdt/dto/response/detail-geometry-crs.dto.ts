import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class DetailGeometryCRS {
  @ApiPropertyOptional({ example: 'name' })
  @IsOptional()
  @IsString()
  type?: string;

  @ApiPropertyOptional({ example: { name: 'EPSG:4326' } })
  @IsOptional()
  properties?: {
    name?: string;
  };
}
