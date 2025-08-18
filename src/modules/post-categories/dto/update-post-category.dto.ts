import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';
import { CreatePostCategoryDto } from './create-post-category.dto';

export class UpdatePostCategoryDto extends PartialType(CreatePostCategoryDto) {
  @ApiProperty()
  @IsNotEmpty()
  name: string;
}
