import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class PlanningLoGioi {
  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  mathuadat?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  chieusau?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  tenduong?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  roadorient?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  logioi?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  huongtiepgiap?: string;

  @ApiPropertyOptional()
  @IsOptional()
  dientichxd?: any;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  maduonggt?: number;

  @ApiPropertyOptional()
  @IsOptional()
  chieungang?: any;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  type?: string;

  @ApiPropertyOptional()
  @IsOptional()
  geometry?: any;
}
