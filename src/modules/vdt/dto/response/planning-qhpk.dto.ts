import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { LandGeometry } from './land-geometry.dto';

export class PlanningQHPK {
  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  mathuadat?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @ValidateNested()
  @Type(() => LandGeometry)
  geometry?: LandGeometry;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  maquyuoc?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  rgbcolor?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  gid?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  ranhlayer?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  tldientich?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  chucnang?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  maopho?: string | null;
}
