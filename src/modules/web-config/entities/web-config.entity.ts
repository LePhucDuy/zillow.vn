import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'web_config' })
export class WebConfigEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'json', nullable: true })
  contact_info: any;

  @Column({ type: 'json', nullable: true })
  store: any;

  @Column({ type: 'json', nullable: true })
  social: any;
}
