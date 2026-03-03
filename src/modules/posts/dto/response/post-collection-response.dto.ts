import { BaseResponseDto } from '@/core/interfaces/base.dto';
import { PostCategoryResponseDto } from '@/modules/post-categories/dto/response/post-category-response.dto';
import { PostStatus } from '@/shared/enums/post-status';
import { Exclude, Expose } from 'class-transformer';

@Exclude()
export class PostCollectionResponseDto extends BaseResponseDto {
  @Expose()
  id: number;
  @Expose()
  title: string;
  @Expose()
  slug: string;
  @Expose()
  excerpt: string;
  @Expose()
  featuredImage?: string;
  // @Expose()
  // featuredImageUrl?: string;
  @Expose()
  isFeatured: boolean;
  @Expose()
  postCategory?: PostCategoryResponseDto;
  @Expose()
  status: PostStatus;
  @Expose()
  createdAt: Date;
}
