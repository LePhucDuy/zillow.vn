import { ListingEntity } from '@/modules/listings/entities/listing.entity';
import { UserEntity } from '@/modules/users/entities/user.entity';
import { ListingStatus } from '@/shared/enums/listing-status.enum';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  JoinColumn,
} from 'typeorm';

@Entity('listing_snapshots')
export class ListingSnapshotEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'listing_id' })
  listingId: number;

  @Column({ name: 'raw_data', type: 'json' })
  rawData: any;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  @Column()
  status: ListingStatus;

  @Column({ name: 'rejected_reason' })
  rejectedReason: string;

  @ManyToOne(() => ListingEntity, (listing) => listing.listingSnapshots, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'listing_id' })
  listing: ListingEntity;

  @ManyToOne(() => UserEntity, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'created_by' })
  createdBy: UserEntity;

  @Column({ name: 'created_by' })
  createdById: number;
}
