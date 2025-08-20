import { ProvinceEntity } from '@/modules/geography/entities/province.entity';
import { WardEntity } from '@/modules/geography/entities/ward.entity';
import { PropertyOwnerEntity } from '@/modules/property-owners/entities/property-owner.entity';
import { PropertyTypeEntity } from '@/modules/property-types/entities/property-type.entity';
import { PropertyDirection } from '@/shared/enums/property-direction.enum';
import { PropertyStatus } from '@/shared/enums/property-status.enum';
import { IsOptional } from 'class-validator';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity('properties')
export class PropertyEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => PropertyTypeEntity, { eager: true })
  propertyType: PropertyTypeEntity;

  @Column({ name: 'unique_identifier' })
  uniqueIdentifier: string;

  @Column({ nullable: true })
  @IsOptional()
  title: string;

  @Column()
  slug: string;

  @Column({ nullable: true })
  @IsOptional()
  description: string;

  @Column()
  area: number;

  @Column()
  address: string;

  @ManyToOne(() => ProvinceEntity, { eager: true })
  province: ProvinceEntity;

  @ManyToOne(() => WardEntity, { eager: true })
  ward: WardEntity;

  @Column({
    type: 'geography',
    spatialFeatureType: 'Point',
    srid: 4326,
    nullable: true,
  })
  @Index({ spatial: true })
  @IsOptional()
  location: string;

  @Column({ nullable: true })
  @IsOptional()
  direction: PropertyDirection;

  @Column({ name: 'number_of_floors', default: 1 })
  numberOfFloors: number;

  @Column({ name: 'number_of_bedrooms', default: 1 })
  numberOfBedrooms: number;

  @Column({ name: 'number_of_bathrooms', default: 1 })
  numberOfBathrooms: number;

  @Column({ name: 'legal_status' })
  legalStatus: string;

  @Column({ name: 'qr_link' })
  qrLink: string;

  @Column()
  status: PropertyStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', nullable: true })
  @IsOptional()
  updatedAt: Date;

  @OneToMany(() => PropertyOwnerEntity, (owner) => owner.property, {
    cascade: true,
  })
  owners: PropertyOwnerEntity[];
}
