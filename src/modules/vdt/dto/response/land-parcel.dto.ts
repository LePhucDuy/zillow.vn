import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { BaseLandParcel } from './base-land-parcel.dto';
import { Place } from './place.dto';
import { Planning } from './planning.dto';
import { Detail } from './detail.dto';
import { PriceHistories } from './price-histories.dto';

export class LandParcel extends BaseLandParcel {
  @ApiPropertyOptional({ type: () => Place, description: 'Location information' })
  @IsOptional()
  @ValidateNested()
  @Type(() => Place)
  place?: Place;

  @ApiPropertyOptional({ type: () => Planning, description: 'Urban planning and zoning details' })
  @IsOptional()
  @ValidateNested()
  @Type(() => Planning)
  planning?: Planning;

  @ApiPropertyOptional({ type: () => Detail, description: 'Detailed property information' })
  @IsOptional()
  @ValidateNested()
  @Type(() => Detail)
  detail?: Detail;

  @ApiPropertyOptional({ type: () => PriceHistories, description: 'Historical pricing data' })
  @IsOptional()
  @ValidateNested()
  @Type(() => PriceHistories)
  priceHistories?: PriceHistories;
}
