import { Column, Entity, OneToMany, PrimaryColumn } from 'typeorm';
import { WardEntity } from './ward.entity';

@Entity({
  name: 'provinces',
})
export class ProvinceEntity {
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

  @OneToMany(() => WardEntity, (ward) => ward.province)
  wards: WardEntity[];
}
