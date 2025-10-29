import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class PropertyInformationQueryDto {
  @ApiPropertyOptional({ example: '23-17' })
  @IsOptional()
  @IsString()
  uniqueIdentifier: string;

  @ApiPropertyOptional({ example: '79' })
  @IsOptional()
  @IsString()
  provinceCode: string;

  @ApiPropertyOptional({ example: '26740' })
  @IsOptional()
  @IsString()
  wardCode: string;

  @ApiPropertyOptional({ example: 'Nguyễn Văn Cừ' })
  @IsOptional()
  @IsString()
  streetName: string;

  @ApiPropertyOptional({ example: 10.762622 })
  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  lat: number;

  @ApiPropertyOptional({ example: 106.660172 })
  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  lng: number;
}
