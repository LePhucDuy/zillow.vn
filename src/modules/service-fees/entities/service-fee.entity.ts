import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('service_fees')
export class ServiceFeeEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'service_name' })
  serviceName: string;

  @Column({ name: 'service_code', unique: true })
  serviceCode: string;

  @Column({
    name: 'fee_amount',
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: 0,
  })
  feeAmount: number;

  @Column({ name: 'fee_points', type: 'int', default: 0 })
  feePoints: number;

  @Column({ name: 'referral_points', type: 'int', default: 0 })
  referralPoints: number;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;

  @Column({ name: 'description', type: 'text', nullable: true })
  description?: string;

  @CreateDateColumn({
    name: 'created_at',
  })
  createdAt: Date;

  @UpdateDateColumn({
    name: 'updated_at',
  })
  updatedAt: Date;
}
