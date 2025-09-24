import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToMany,
} from 'typeorm';
import { PropertyEntity } from '@/modules/properties/entities/property.entity';

@Entity('property_owners')
export class PropertyOwnerEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'ownership_start_date', type: 'date' })
  ownershipStartDate: Date;

  @Column({ name: 'ownership_end_date', type: 'date', nullable: true })
  ownershipEndDate?: Date | null;

  @Column({ name: 'cccd', nullable: true })
  cccd?: string;

  @Column({ name: 'full_name', nullable: true })
  fullName?: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ManyToMany(() => PropertyEntity, (property) => property.owners)
  properties: PropertyEntity[];
}
