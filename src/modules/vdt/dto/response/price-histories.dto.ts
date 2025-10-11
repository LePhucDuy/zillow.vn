import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { PriceHistoryItem } from './price-history-item.dto';

export class PriceHistories {
  @ApiPropertyOptional({ example: 'District 1, Ho Chi Minh City' })
  @IsOptional()
  @IsString()
  full_name?: string;

  @ApiPropertyOptional({ example: 12345 })
  @IsOptional()
  @IsNumber()
  ward_id?: number;

  @ApiPropertyOptional({
    type: [PriceHistoryItem],
    description: 'List of sale price history records',
  })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PriceHistoryItem)
  sale_price_histories?: PriceHistoryItem[];

  @ApiPropertyOptional({
    type: [PriceHistoryItem],
    description: 'List of rent price history records',
  })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PriceHistoryItem)
  rent_price_histories?: PriceHistoryItem[];
}
