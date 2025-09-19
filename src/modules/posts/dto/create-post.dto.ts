import { PostStatus } from '@/shared/enums/post-status';
import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNotEmpty, IsOptional } from 'class-validator';
import { Transform } from 'class-transformer';

export class CreatePostDto {
  @ApiProperty()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ required: false })
  @IsOptional()
  slug?: string;

  @ApiProperty({
    required: false,
    type: [String],
  })
  @IsOptional()
  @IsArray()
  @Transform(({ value }) => {
    if (!value) return [];
    try {
      return JSON.parse(value);
    } catch {
      return [value];
    }
  })
  tags: string[];

  @ApiProperty({ required: false, default: null })
  @IsOptional()
  postCategoryId?: number;

  @ApiProperty()
  @IsNotEmpty()
  excerpt: string;

  @ApiProperty()
  @IsNotEmpty()
  content: string;

  @ApiProperty({ required: false, default: null })
  @IsOptional()
  keywords?: string;

  @ApiProperty({
    type: 'string',
    format: 'binary',
    required: false,
  })
  @IsOptional()
  featuredImage?: Express.Multer.File;

  @ApiProperty({ default: false })
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  isFeatured: boolean;

  @ApiProperty({ enum: PostStatus })
  @IsNotEmpty()
  status: PostStatus;
}
