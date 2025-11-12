import { PaginationQueryDto } from '@/modules/shared/dto/pagination-query.dto';
import { AreaRange } from '@/shared/enums/area-range.enum';
import { ListingCategoryType } from '@/shared/enums/listing-category-type';
import { ListingStatus } from '@/shared/enums/listing-status.enum';
import { ListingType } from '@/shared/enums/listing-type.enum';
import { PriceRange } from '@/shared/enums/price-range.enum';
import { PriceUnit } from '@/shared/enums/price-unit.enun';
import { PropertyDirection } from '@/shared/enums/property-direction.enum';
import { ListingSortBy, SortOrder } from '@/shared/enums/sort.enum';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';

export class ListingPaginateUserDto extends PaginationQueryDto {
  @ApiPropertyOptional({ enum: PriceRange })
  @IsOptional()
  @IsEnum(PriceRange)
  priceRange?: PriceRange;

  @ApiPropertyOptional({ enum: PriceUnit })
  @IsOptional()
  @IsEnum(PriceUnit)
  priceUnit?: PriceUnit;

  @ApiPropertyOptional({ enum: AreaRange })
  @IsOptional()
  @IsEnum(AreaRange)
  areaRange?: AreaRange;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  provinceCode?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  wardCode?: string;

  @ApiPropertyOptional({ enum: ListingCategoryType })
  @IsOptional()
  @IsEnum(ListingCategoryType)
  listingCategoryType?: ListingCategoryType;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  listingCategoryId?: number;

  @ApiPropertyOptional({ enum: ListingType })
  @IsOptional()
  @IsEnum(ListingType)
  type?: ListingType;

  @ApiPropertyOptional({ enum: PropertyDirection })
  @IsOptional()
  @IsEnum(PropertyDirection)
  direction?: PropertyDirection;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  keyword?: string;

  @ApiPropertyOptional({ enum: ListingSortBy })
  @IsOptional()
  @IsEnum(ListingSortBy)
  sortBy?: ListingSortBy;

  @ApiPropertyOptional({ enum: SortOrder })
  @IsOptional()
  @IsEnum(SortOrder)
  sortOrder?: SortOrder;

  @ApiPropertyOptional()
  @IsOptional()
  isFeature?: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  updatedAt?: string;

  @ApiPropertyOptional({ enum: ListingStatus })
  @IsOptional()
  @IsEnum(ListingStatus)
  status?: ListingStatus;
}

export class ListingPaginateWithUserId extends ListingPaginateUserDto {
  @IsOptional()
  userId?: number;
}
