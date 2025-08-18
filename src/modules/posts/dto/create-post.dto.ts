import { PostStatus } from '@/shared/enums/post-status';
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional } from 'class-validator';

export class CreatePostDto {
  @ApiProperty()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    required: false,
  })
  @IsOptional()
  slug: string;

  @ApiProperty({
    required: false,
    default: null,
  })
  @IsOptional()
  postCategoryId: number;

  @ApiProperty()
  @IsNotEmpty()
  excerpt: string;

  @ApiProperty()
  @IsNotEmpty()
  content: string;

  @ApiProperty({
    required: false,
    default: null,
  })
  @IsOptional()
  keywords: string;

  @ApiProperty({
    required: false,
    default: null,
  })
  @IsOptional()
  featuredImage?: string;

  @ApiProperty({
    enum: PostStatus,
  })
  @IsNotEmpty()
  status: PostStatus;
}
