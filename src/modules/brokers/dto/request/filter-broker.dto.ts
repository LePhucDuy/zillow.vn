import { PaginationQueryDto } from '@/modules/shared/dto/pagination-query.dto';
import { ApiProperty } from '@nestjs/swagger';
import { IsOptional } from 'class-validator';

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
}
