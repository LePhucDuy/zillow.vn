import { BrokerCertificate } from '@/modules/broker_certificates/entities/broker_certificate.entity';
import { UserEntity } from '@/modules/users/entities/user.entity';
import { BrokerType } from '@/shared/enums/broker-type.enum';
import { Status } from '@/shared/enums/status.enum';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';

@Entity('brokers')
export class BrokerEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'user_id' })
  userId: number;

  @OneToOne(() => UserEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: UserEntity;

  @Column({ name: 'broker_type' })
  brokerType: BrokerType;

  @Column({ name: 'verification_status', default: 'pending' })
  verificationStatus: string;

  @Column({ type: 'double precision', default: 0.0 })
  rating: number;

  @Column({ name: 'company_name', type: 'varchar', nullable: true })
  companyName: string | null;

  @Column({ name: 'business_license_url', type: 'varchar', nullable: true })
  businessLicenseUrl: string | null;

  @Column({ name: 'ekyb_status', type: 'varchar', nullable: true })
  ekybStatus: Status | null;

  @OneToMany(
    () => BrokerCertificate,
    (brokerCertificate) => brokerCertificate.broker,
  )
  brokerCertificates?: BrokerCertificate[];
}
