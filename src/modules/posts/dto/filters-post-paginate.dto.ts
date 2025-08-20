import { PaginationQueryDto } from '@/modules/shared/dto/pagination-query.dto';
import { PostStatus } from '@/shared/enums/post-status';
import { ApiProperty } from '@nestjs/swagger';
import { IsOptional } from 'class-validator';

export class FiltersPostPaginateDto extends PaginationQueryDto {
  @ApiProperty({
    required: false,
  })
  @IsOptional()
  search?: string;

  @ApiProperty({
    enum: PostStatus,
    required: false,
  })
  @IsOptional()
  status?: PostStatus;

  @ApiProperty({
    required: false,
    default: null,
  })
  @IsOptional()
  postCategoryId?: number;
}
