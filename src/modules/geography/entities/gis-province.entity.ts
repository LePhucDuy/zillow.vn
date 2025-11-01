import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('gis_provinces')
export class GisProvinceEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    name: 'province_code',
  })
  provinceCode: string;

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
