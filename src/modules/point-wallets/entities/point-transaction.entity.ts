import { ServiceFeeEntity } from '@/modules/service-fees/entities/service-fee.entity';
import { UserEntity } from '@/modules/users/entities/user.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { PointWalletEntity } from './point-wallet.entity';

@Entity('point_transactions')
export class PointTransactionEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    name: 'point_wallet_id',
  })
  pointWalletId: number;

  @ManyToOne(() => PointWalletEntity)
  @JoinColumn({ name: 'point_wallet_id' })
  pointWallet: PointWalletEntity;

  @Column({
    name: 'source_user_id',
    type: 'int',
    nullable: true,
  })
  sourceUserId: number | null;

  @ManyToOne(() => UserEntity)
  @JoinColumn({ name: 'source_user_id' })
  sourceUser: UserEntity | null;

  @Column({
    name: 'service_fee_id',
    type: 'int',
    nullable: true,
  })
  serviceFeeId: number | null;

  @ManyToOne(() => ServiceFeeEntity)
  @JoinColumn({ name: 'service_fee_id' })
  serviceFee: ServiceFeeEntity | null;

  @Column({
    name: 'points_changed',
    type: 'int',
  })
  pointsChanged: number;

  @Column({
    name: 'type',
    type: 'varchar',
  })
  type: string;

  @CreateDateColumn({
    name: 'created_at',
  })
  createdAt: Date;
}
