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
import { IsOptional } from 'class-validator';

@Entity('property_owners')
export class PropertyOwnerEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => PropertyEntity, (property) => property.owners, {
    onDelete: 'CASCADE',
  })
  property: PropertyEntity;

  @Column({ name: 'user_id' })
  @IsOptional()
  userId: number;

  @ManyToOne(() => UserEntity, { nullable: true })
  @JoinColumn({ name: 'user_id' })
  user: UserEntity;

  @Column({ name: 'ownership_start_date' })
  ownershipStartDate: Date;

  @Column({ name: 'ownership_end_date', type: 'date', nullable: true })
  @IsOptional()
  ownershipEndDate: Date | null;

  @Column({ name: 'cccd', nullable: true })
  @IsOptional()
  cccd: string;

  @Column({ name: 'full_name', nullable: true })
  @IsOptional()
  fullName: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
