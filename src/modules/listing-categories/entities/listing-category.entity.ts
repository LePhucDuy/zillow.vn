import { ListingEntity } from '@/modules/listings/entities/listing.entity';
import { ListingCategoryType } from '@/shared/enums/listing-category-type';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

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

  @OneToMany(() => ListingEntity, (listing) => listing.listingCategory)
  listings: ListingEntity[];
}
