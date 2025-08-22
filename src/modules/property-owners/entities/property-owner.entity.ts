import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  JoinColumn,
} from 'typeorm';
import { UserEntity } from '@/modules/users/entities/user.entity';
import { PropertyEntity } from '@/modules/properties/entities/property.entity';

@Entity('property_owners')
export class PropertyOwnerEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => PropertyEntity, (property) => property.owners, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'property_id' })
  property: PropertyEntity;

  @ManyToOne(() => UserEntity, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'user_id' })
  user?: UserEntity;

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
}
