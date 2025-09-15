import { ListingCategoryEntity } from '@/modules/listing-categories/entities/listing-category.entity';
import { ListingDocumentEntity } from '@/modules/listing-documents/entities/listing-document.entity';
import { ListingMediaEntity } from '@/modules/listing-media/entities/listing-media.entity';
import { PropertyEntity } from '@/modules/properties/entities/property.entity';
import { UpdateListingHistoryEntity } from '@/modules/update-listing-histories/entities/update-listing-history.entity';
import { UserEntity } from '@/modules/users/entities/user.entity';
import { ListerType } from '@/shared/enums/lister-type.enum';
import { ListingStatus } from '@/shared/enums/listing-status.enum';
import { ListingType } from '@/shared/enums/listing-type.enum';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('listings')
export class ListingEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'property_id' })
  propertyId: number;

  @ManyToOne(() => PropertyEntity, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'property_id' })
  property: PropertyEntity;

  @Column({
    name: 'property_data',
    type: 'jsonb',
    nullable: true,
  })
  propertyData?: Record<string, any> | null = {};

  @Column({ name: 'listing_category_id' })
  listingCategoryId: number;

  @ManyToOne(() => ListingCategoryEntity, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'listing_category_id' })
  listingCategory: ListingCategoryEntity;

  @Column({ name: 'user_id', nullable: true })
  userId: number | null;

  @Column({ name: 'lister_type' })
  listerType: ListerType;

  @Column({ type: 'decimal' })
  price: number;

  @Column({ name: 'price_unit', nullable: true })
  priceUnit: string;

  @Column({ nullable: true })
  description: string;

  @Column('text', { array: true, nullable: true })
  tags: string[];

  @Column({ name: 'listing_type' })
  listingType: ListingType;

  @Column({ name: 'is_first_listing', type: 'boolean', default: false })
  isFirstListing: boolean;

  @Column({ name: 'is_featured', type: 'boolean', default: false })
  isFeatured: boolean;

  @Column({ default: 'pending' })
  status: ListingStatus = ListingStatus.PENDING;

  @Column({ name: 'rejected_reason', nullable: true, type: 'varchar' })
  rejectedReason: string | null;

  @Column({ name: 'expire_at', type: 'date', nullable: true })
  expireAt: Date | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz', nullable: true })
  updatedAt: Date | null;

  @ManyToOne(() => UserEntity, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'user_id' })
  user: UserEntity;

  @OneToMany(
    () => UpdateListingHistoryEntity,
    (history: UpdateListingHistoryEntity) => history.listing,
  )
  updateHistories: UpdateListingHistoryEntity[];

  @OneToMany(
    () => ListingMediaEntity,
    (media: ListingMediaEntity) => media.listing,
  )
  medias: ListingMediaEntity[];

  @OneToMany(() => ListingDocumentEntity, (doc) => doc.listing)
  documents: ListingDocumentEntity[];
}
