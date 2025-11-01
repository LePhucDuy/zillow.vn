import { BrokerEntity } from '@/modules/brokers/entities/broker.entity';
import {
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { UserEntity } from '../../users/entities/user.entity';

@Entity({ name: 'broker_favorites' })
export class BrokerFavoriteEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => UserEntity, (user) => user.brokerFavorites, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'user_id' })
  user: UserEntity;

  @ManyToOne(() => BrokerEntity, (broker) => broker.brokerFavorites, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'broker_id' })
  broker: BrokerEntity;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;
}
