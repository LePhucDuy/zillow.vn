import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsArray } from 'class-validator';

export class LandGeometry {
  @ApiPropertyOptional({ example: 'Polygon' })
  @IsOptional()
  @IsString()
  type?: string;

  @ApiPropertyOptional({
    description: 'Nested coordinates for the land geometry.',
  })
  @IsOptional()
  @IsArray()
  coordinates?: number[][][][];
}
