import { Exclude, Expose } from 'class-transformer';

@Exclude()
export class PostCategoryResponseDto {
  @Expose()
  id: number;
  @Expose()
  name: string;
  @Expose()
  slug: string;
}
