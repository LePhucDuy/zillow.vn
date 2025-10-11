import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsNumber, IsOptional, ValidateNested } from 'class-validator';
import { PlanningDSTTDoan } from './planning-dsttdoan.dto';
import { PlanningLoGioi } from './planning-lo-gioi.dto';
import { PlanningQHPK } from './planning-qhpk.dto';

export class Planning {
  @ApiPropertyOptional()
  @IsOptional()
  landlot_id?: any;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  parcel_id?: number;

  @ApiPropertyOptional({ type: [PlanningQHPK] })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PlanningQHPK)
  qhpk?: PlanningQHPK[];

  @ApiPropertyOptional({ type: [PlanningLoGioi] })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PlanningLoGioi)
  lo_gioi?: PlanningLoGioi[];

  @ApiPropertyOptional()
  @IsOptional()
  general?: any;

  @ApiPropertyOptional({ type: [PlanningDSTTDoan] })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PlanningDSTTDoan)
  ds_ttdoan?: PlanningDSTTDoan[];
}
