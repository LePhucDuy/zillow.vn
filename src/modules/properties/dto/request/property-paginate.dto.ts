import { PaginationQueryDto } from '@/modules/shared/dto/pagination-query.dto';
import { AreaRange } from '@/shared/enums/area-range.enum';
import { LegalDocumentStatus } from '@/shared/enums/legal-document-status.enum';
import { ListingCategoryType } from '@/shared/enums/listing-category-type';
import { PropertyDirection } from '@/shared/enums/property-direction.enum';
import { PropertyStatus } from '@/shared/enums/property-status.enum';
import { ListingSortBy, SortOrder } from '@/shared/enums/sort.enum';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString } from 'class-validator';

export class PropertyPaginateUserDto extends PaginationQueryDto {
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

  @ApiPropertyOptional({ enum: LegalDocumentStatus })
  @IsOptional()
  @IsEnum(LegalDocumentStatus)
  legalStatus?: LegalDocumentStatus;

  @ApiPropertyOptional({ enum: PropertyStatus })
  @IsOptional()
  @IsEnum(PropertyStatus)
  status?: PropertyStatus;

  @ApiPropertyOptional({ enum: PropertyDirection })
  @IsOptional()
  @IsEnum(PropertyDirection)
  direction?: PropertyDirection;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  keyword?: string;
}
