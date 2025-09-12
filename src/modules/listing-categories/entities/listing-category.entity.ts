import { ListingCategoryType } from '@/shared/enums/listing-category-type';
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'listing_categories' })
export class ListingCategoryEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  slug: string;

  @Column({ nullable: true })
  description?: string;

  @Column()
  type: ListingCategoryType;
}
