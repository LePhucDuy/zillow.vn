import { Entity, Column, ManyToOne, PrimaryColumn, JoinColumn } from 'typeorm';
import { PropertyEntity } from '@/modules/properties/entities/property.entity';
import { PropertyOwnerEntity } from '@/modules/property-owners/entities/property-owner.entity';

@Entity('property_owner_properties')
export class PropertyOwnerPropertyEntity {
  @PrimaryColumn({ name: 'property_owner_id' })
  propertyOwnerId: number;

  @PrimaryColumn({ name: 'property_id' })
  propertyId: number;

  @Column({ name: 'ownership_start_date', type: 'date', nullable: true })
  ownershipStartDate?: Date | null;

  @Column({ name: 'ownership_end_date', type: 'date', nullable: true })
  ownershipEndDate?: Date | null;

  @ManyToOne(() => PropertyOwnerEntity, (owner) => owner.propertyConnections, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'property_owner_id' })
  owner: PropertyOwnerEntity;

  @ManyToOne(() => PropertyEntity, (property) => property.ownerConnections, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'property_id' })
  property: PropertyEntity;
}
