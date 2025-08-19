import { PostEntity } from '@/modules/posts/entities/post.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity({
  name: 'post_categories',
})
export class PostCategoryEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  slug: string;

  @OneToMany(() => PostEntity, (post) => post.postCategory, {
    cascade: true,
  })
  posts: PostEntity[];
}
