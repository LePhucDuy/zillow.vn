import { FavoriteEntity } from '@/modules/favorites/entities/favorite.entity';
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
  JoinColumn,
} from 'typeorm';

@Entity('properties')
export class PropertyEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'property_type', type: 'int', unsigned: true })
  propertyTypeId: number;

  @ManyToOne(() => PropertyTypeEntity, { eager: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'property_type' })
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
  @JoinColumn({ name: 'province_code' })
  province: ProvinceEntity;

  @ManyToOne(() => WardEntity, { eager: true })
  @JoinColumn({ name: 'ward_code' })
  ward: WardEntity;

  @Column({
    type: 'geometry',
    spatialFeatureType: 'Point',
    srid: 4326,
    nullable: true,
  })
  @IsOptional()
  location: { type: 'Point'; coordinates: number[] };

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

  @OneToMany(() => FavoriteEntity, (fav) => fav.property)
  favorites: FavoriteEntity[];
}
