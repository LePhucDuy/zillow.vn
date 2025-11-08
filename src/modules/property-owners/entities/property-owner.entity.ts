import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';
import { PropertyOwnerPropertyEntity } from './property-owner-properties.entity';

@Entity('property_owners')
export class PropertyOwnerEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'cccd', nullable: true })
  cccd?: string;

  @Column({ name: 'full_name', nullable: true })
  fullName?: string;

  @Column({ nullable: true })
  phone?: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @OneToMany(() => PropertyOwnerPropertyEntity, (pop) => pop.owner)
  propertyConnections: PropertyOwnerPropertyEntity[];
}
