import { BrokerEntity } from '@/modules/brokers/entities/broker.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  JoinColumn,
} from 'typeorm';

@Entity('broker_certificates')
export class BrokerCertificate {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => BrokerEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'broker_id' })
  broker: BrokerEntity;

  @Column()
  url: string;

  @Column({ name: 'certificate_type' })
  certificateType: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
