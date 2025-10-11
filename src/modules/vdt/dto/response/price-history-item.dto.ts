import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class PriceHistoryItem {
  @ApiPropertyOptional({ example: 2, description: 'Quarter number (1-4)' })
  @IsOptional()
  @IsNumber()
  quarter?: number;

  @ApiPropertyOptional({ example: 2024, description: 'Year of the record' })
  @IsOptional()
  @IsNumber()
  year?: number;

  @ApiPropertyOptional({ example: 1000, description: 'Minimum price' })
  @IsOptional()
  @IsNumber()
  min?: number;

  @ApiPropertyOptional({ example: 1500, description: 'Maximum price' })
  @IsOptional()
  @IsNumber()
  max?: number;

  @ApiPropertyOptional({ example: 1200, description: 'Average price' })
  @IsOptional()
  @IsNumber()
  avg?: number;

  @ApiPropertyOptional({ example: 'USD', description: 'Currency of the price' })
  @IsOptional()
  @IsString()
  currency?: string;

  @ApiPropertyOptional({
    example: 'm²',
    description: 'Measurement unit (e.g. m², month)',
  })
  @IsOptional()
  @IsString()
  unit?: string;
}
