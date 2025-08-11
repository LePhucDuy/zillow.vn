import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';
import { ProvinceEntity } from './province.entity';

@Entity({
  name: 'wards',
})
export class WardEntity {
  @PrimaryColumn()
  code: string;

  @Column()
  name: string;

  @Column({
    name: 'name_en',
  })
  nameEn: string;

  @Column({
    name: 'full_name',
  })
  fullName: string;

  @Column({
    name: 'full_name_en',
  })
  fullNameEn: string;

  @Column({
    name: 'code_name',
  })
  codeName: string;

  @Column({
    name: 'province_code',
    nullable: true,
  })
  provinceCode: string;

  @ManyToOne(() => ProvinceEntity, (province) => province.wards)
  @JoinColumn({ name: 'province_code' })
  province: ProvinceEntity;
}
