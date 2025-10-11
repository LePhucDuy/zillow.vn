import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class PlanningDSTTDoan {
  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  id?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  ten_do_an?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  qhpkranh_geom?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  coquanpd?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  gidqhpkranh?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  qhpkranh_maqh?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  soqd?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  maqhpkranh_new?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  qhpkranh_stt?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  ngayduyet?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  maqhpkranh?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  quyetdinh_pdf?: string;
}
