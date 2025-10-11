import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class SheetPlotQueryDto {
  @ApiProperty({
    example: '4',
    description: 'Plot number of the land parcel',
  })
  @IsNotEmpty()
  @IsString()
  plotNumber: string;

  @ApiProperty({
    example: '35',
    description: 'Sheet number of the land parcel',
  })
  @IsNotEmpty()
  @IsString()
  sheetNumber: string;

  @ApiPropertyOptional({ example: 3027163, description: 'Ward ID for filtering' })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  wardId?: number;
}
