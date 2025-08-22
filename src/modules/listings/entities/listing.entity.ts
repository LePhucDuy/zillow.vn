import { ListingMedia } from '@/modules/listing-media/entities/listing-media.entity';
import { PropertyEntity } from '@/modules/properties/entities/property.entity';
import { UpdateListingHistoryEntity } from '@/modules/update-listing-histories/entities/update-listing-history.entity';
import { UserEntity } from '@/modules/users/entities/user.entity';
import { ListingType } from '@/shared/enums/listing-type.enum';
import { Status } from '@/shared/enums/status.enum';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
  JoinColumn,
} from 'typeorm';

@Entity('listings')
export class ListingEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'property_id' })
  propertyId: number;

  @Column({ name: 'broker_id', nullable: true })
  brokerId: number | null;

  @Column({ name: 'lister_type' })
  listerType: string;

  @Column({ type: 'decimal' })
  price: number;

  @Column({ name: 'price_unit', nullable: true })
  priceUnit: string;

  @Column({ nullable: true })
  description: string;

  @Column({ name: 'listing_type' })
  listingType: ListingType;

  @Column({ name: 'is_first_listing', type: 'boolean', default: false })
  isFirstListing: boolean;

  @Column({ name: 'is_featured', type: 'boolean', default: false })
  isFeatured: boolean;

  @Column({ default: 'Pending' })
  status: Status = Status.PENDING;

  @Column({ name: 'rejected_reason', nullable: true, type: 'varchar' })
  rejectedReason: string | null;

  @Column({ name: 'expire_at', type: 'date', nullable: true })
  expireAt: Date | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz', nullable: true })
  updatedAt: Date | null;

  @ManyToOne(() => PropertyEntity, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'property_id' })
  property: PropertyEntity;

  @ManyToOne(() => UserEntity, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'broker_id' })
  broker: UserEntity;

  @OneToMany(
    () => UpdateListingHistoryEntity,
    (history: UpdateListingHistoryEntity) => history.listing,
  )
  updateHistories: UpdateListingHistoryEntity[];

  @OneToMany(() => ListingMedia, (media: ListingMedia) => media.listing)
  medias: ListingMedia[];
}
