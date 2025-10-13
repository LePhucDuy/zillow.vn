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
import { FavoriteEntity } from '@/modules/favorites/entities/favorite.entity';
import { ProvinceEntity } from '@/modules/geography/entities/province.entity';
import { WardEntity } from '@/modules/geography/entities/ward.entity';
import { LegalDocumentStatus } from '@/shared/enums/legal-document-status.enum';
import { PropertyDirection } from '@/shared/enums/property-direction.enum';
import { PropertyStatus } from '@/shared/enums/property-status.enum';
import { IsOptional } from 'class-validator';
import { PropertyOwnerPropertyEntity } from '@/modules/property-owners/entities/property-owner-properties.entity';

@Entity('properties')
export class PropertyEntity {
  @PrimaryGeneratedColumn()
  id: number;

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

  @Column({ name: 'province_code' })
  provinceCode: string;

  @Column({ name: 'ward_code' })
  wardCode: string;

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

  @Column({ name: 'multi_polygon', type: 'jsonb', nullable: true })
  @IsOptional()
  multiPolygon: {
    type: 'MultiPolygon';
    coordinates: number[][][][];
  };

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
  legalStatus: LegalDocumentStatus;

  @Column({ name: 'qr_link' })
  qrLink: string;

  @Column()
  status: PropertyStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', nullable: true })
  @IsOptional()
  updatedAt: Date;

  @OneToMany(() => PropertyOwnerPropertyEntity, (pop) => pop.property, {
    cascade: true,
  })
  ownerConnections: PropertyOwnerPropertyEntity[];

  @OneToMany(() => FavoriteEntity, (fav) => fav.property)
  favorites: FavoriteEntity[];

  get owners() {
    return (
      this.ownerConnections?.map((c) => ({
        ...c.owner,
        ownershipStartDate: c.ownershipStartDate,
        ownershipEndDate: c.ownershipEndDate,
      })) ?? []
    );
  }
}
