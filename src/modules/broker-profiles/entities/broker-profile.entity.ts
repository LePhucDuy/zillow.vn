import { BrokerEntity } from '@/modules/brokers/entities/broker.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
} from 'typeorm';

@Entity('broker_profiles')
export class BrokerProfileEntity {
  @PrimaryGeneratedColumn({ unsigned: true })
  id: number;

  @Column({ nullable: true })
  banner?: string;

  @Column({ nullable: true })
  description?: string;

  @Column({ name: 'broker_id', unsigned: true })
  brokerId: number;

  @OneToOne(() => BrokerEntity, (broker) => broker.brokerProfile, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'broker_id' })
  broker: BrokerEntity;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt: Date;
}
