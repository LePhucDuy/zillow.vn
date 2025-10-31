import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('gis_wards')
export class GisWardEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    name: 'ward_code',
  })
  wardCode: string;

  @Column({
    name: 'gis_server_id',
  })
  gisServerId?: string;

  @Column({
    name: 'area_km2',
  })
  areaKm2?: number;

  @Column({
    name: 'bbox',
    type: 'geometry',
  })
  bbox: any;

  @Column({
    name: 'geom',
    type: 'geometry',
  })
  geom: any;
}
