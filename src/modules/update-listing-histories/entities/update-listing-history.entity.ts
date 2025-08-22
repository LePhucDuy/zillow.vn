import { ListingEntity } from '@/modules/listings/entities/listing.entity';
import { UserEntity } from '@/modules/users/entities/user.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  JoinColumn,
} from 'typeorm';

@Entity('update_listing_histories')
export class UpdateListingHistoryEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'listing_id' })
  listingId: number;

  @Column({ name: 'updated_by' })
  updatedById: number;

  @Column({ name: 'updated_data', type: 'json' })
  updatedData: any;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  @ManyToOne(() => ListingEntity, (listing) => listing.updateHistories, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'listing_id' })
  listing: ListingEntity;

  @ManyToOne(() => UserEntity, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'updated_by' })
  updatedBy: UserEntity;
}
