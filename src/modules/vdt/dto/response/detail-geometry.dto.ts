import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsOptional, IsString, ValidateNested } from 'class-validator';
import { DetailGeometryCRS } from './detail-geometry-crs.dto';

export class DetailGeometry {
  @ApiPropertyOptional({ example: 'MultiPolygon' })
  @IsOptional()
  @IsString()
  type?: string;

  @ApiPropertyOptional({ type: () => DetailGeometryCRS })
  @IsOptional()
  @ValidateNested()
  @Type(() => DetailGeometryCRS)
  crs?: DetailGeometryCRS;

  @ApiPropertyOptional({
    description: 'Coordinates of land polygon',
  })
  @IsOptional()
  coordinates?: number[][][][];
}
