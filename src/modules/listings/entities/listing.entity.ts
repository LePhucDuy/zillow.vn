import { ListingCategoryEntity } from '@/modules/listing-categories/entities/listing-category.entity';
import { ListingDocumentEntity } from '@/modules/listing-documents/entities/listing-document.entity';
import { ListingMediaEntity } from '@/modules/listing-media/entities/listing-media.entity';
import { ListingSnapshotEntity } from '@/modules/listing-snapshots/entities/listing-snapshot.entity';
import { PropertyEntity } from '@/modules/properties/entities/property.entity';
import { UserEntity } from '@/modules/users/entities/user.entity';
import { ListerType } from '@/shared/enums/lister-type.enum';
import { ListingStatus } from '@/shared/enums/listing-status.enum';
import { ListingType } from '@/shared/enums/listing-type.enum';
import { PriceUnit } from '@/shared/enums/price-unit.enun';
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
  priceUnit: PriceUnit;

  @Column({ nullable: true })
  description: string;

  @Column('text', { array: true, nullable: true })
  tags: string[];

  @Column({ type: 'text', name: 'video_links', array: true, nullable: true })
  videoLinks: string[];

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
    () => ListingSnapshotEntity,
    (snapshot: ListingSnapshotEntity) => snapshot.listing,
  )
  listingSnapshots: ListingSnapshotEntity[];

  @OneToMany(
    () => ListingMediaEntity,
    (media: ListingMediaEntity) => media.listing,
  )
  medias: ListingMediaEntity[];

  @OneToMany(() => ListingDocumentEntity, (doc) => doc.listing)
  documents: ListingDocumentEntity[];
}
