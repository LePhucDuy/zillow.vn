import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { ListingEntity } from '@/modules/listings/entities/listing.entity';

@Entity('listing_documents')
export class ListingDocumentEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'listing_id', type: 'int', unsigned: true })
  listingId: number;

  @Column({ name: 'file_name', type: 'varchar' })
  fileName: string;

  @Column({ name: 'file_type', type: 'varchar' })
  fileType: string;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  @ManyToOne(() => ListingEntity, (listing) => listing.documents, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'listing_id' })
  listing: ListingEntity;
}
