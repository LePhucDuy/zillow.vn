import { PaginationQueryDto } from '@/modules/shared/dto/pagination-query.dto';
import { BrokerSort } from '@/shared/enums/broker-sort.enum';
import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsOptional } from 'class-validator';

export class FiltersBrokerPaginateDto extends PaginationQueryDto {
  @ApiProperty({
    required: false,
  })
  @IsOptional()
  keyword?: string;

  @ApiProperty({
    required: false,
  })
  @IsOptional()
  provinceCode?: string;

  @ApiProperty({
    required: false,
  })
  @IsOptional()
  rating?: number;

  @ApiProperty({
    required: false,
    enum: BrokerSort,
  })
  @IsOptional()
  @IsEnum(BrokerSort)
  sortBy?: BrokerSort;
}
