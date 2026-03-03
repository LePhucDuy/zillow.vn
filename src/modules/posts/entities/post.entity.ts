import { PostCategoryEntity } from '@/modules/post-categories/entities/post-category.entity';
import { PostStatus } from '@/shared/enums/post-status';
import { Expose } from 'class-transformer';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  RelationId,
  UpdateDateColumn,
} from 'typeorm';

@Entity({
  name: 'posts',
})
export class PostEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  slug: string;

  @RelationId((post: PostEntity) => post.postCategory)
  postCategoryId!: number;

  @ManyToOne(() => PostCategoryEntity, (category) => category.posts, {
    eager: true,
  })
  @JoinColumn({
    name: 'post_category_id',
  })
  postCategory?: PostCategoryEntity;

  @Column()
  excerpt: string;

  @Column()
  content: string;

  @Column()
  keywords?: string;

  @Column('text', { array: true, nullable: true })
  tags: string[];

  @Column({
    name: 'view_count',
    type: 'int',
    default: 0,
  })
  viewCount: number;

  @Column({
    name: 'featured_image',
    unique: true,
  })
  featuredImage?: string;

  // @Expose()
  // get featuredImageUrl() {
  //   if (this.featuredImage) {
  //     return `${process.env.MINIO_URL}/${process.env.MINIO_BUCKET}/${this.featuredImage}`;
  //   }
  //   return null;
  // }

  @Column({
    name: 'is_featured',
  })
  isFeatured: boolean;

  @Column()
  status: PostStatus;

  @CreateDateColumn({
    name: 'created_at',
  })
  createdAt: Date;

  @UpdateDateColumn({
    name: 'updated_at',
  })
  updatedAt?: Date;
}
