import { BrokerFavoriteEntity } from '@/modules/broker-favorites/entities/broker-favorite.entity';
import { BrokerEntity } from '@/modules/brokers/entities/broker.entity';
import { FavoriteEntity } from '@/modules/favorites/entities/favorite.entity';
import { PointWalletEntity } from '@/modules/point-wallets/entities/point-wallet.entity';
import { SupportTicketEntity } from '@/modules/support_tickets/entities/support-tickets.entity';
import { BrokerStatus } from '@/shared/enums/broker-status.enum';
import { Gender } from '@/shared/enums/gender.enum';
import { Status } from '@/shared/enums/status.enum';
import { UserRole } from '@/shared/enums/user.enum';
import { Exclude, Expose } from 'class-transformer';
import { ProvinceEntity } from 'src/modules/geography/entities/province.entity';
import { WardEntity } from 'src/modules/geography/entities/ward.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({
  name: 'users',
})
export class UserEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    name: 'full_name',
  })
  fullName: string;

  @Column({
    type: 'enum',
    enum: Gender,
    nullable: true,
  })
  gender?: Gender | null;

  @Column({
    name: 'date_of_birth',
    nullable: true,
  })
  dateOfBirth: Date;

  @Column({
    unique: true,
  })
  phone: string;

  @Column({
    unique: true,
    nullable: true,
    type: 'varchar',
  })
  email?: string | null;

  @Column({
    nullable: true,
    type: 'varchar',
  })
  address?: string | null;

  @Column({
    name: 'cccd',
    unique: true,
    nullable: true,
  })
  citizenId: string;

  @Column({
    name: 'cccd_issue_date',
    nullable: true,
  })
  citizenIdIssueDate: Date;

  @Column({
    name: 'cccd_issue_place',
    nullable: true,
  })
  citizenIdIssuePlace: string;

  @Column({
    name: 'ekyc_status',
  })
  ekycStatus: Status;

  @Column({ default: Status.PENDING })
  vneid: Status;

  @Column()
  @Exclude()
  password: string;

  @Column({
    name: 'broker_status',
    default: BrokerStatus.NOT_REGISTERED,
  })
  brokerStatus: BrokerStatus;

  @Column({
    name: 'province_code',
    nullable: true,
  })
  provinceCode: string;

  @OneToOne(() => ProvinceEntity, {
    eager: true,
  })
  @JoinColumn({
    name: 'province_code',
  })
  province?: ProvinceEntity;

  @Column({
    name: 'ward_code',
    nullable: true,
  })
  wardCode: string;

  @OneToOne(() => WardEntity, {
    eager: true,
  })
  @JoinColumn({
    name: 'ward_code',
  })
  ward?: WardEntity;

  @Column()
  role: UserRole;

  @Column({
    nullable: true,
  })
  avatar: string;

  @CreateDateColumn({
    name: 'created_at',
  })
  createdAt: Date;

  @UpdateDateColumn({
    name: 'updated_at',
    nullable: true,
  })
  updatedAt: Date;

  @OneToOne(() => BrokerEntity, (broker) => broker.user)
  broker?: BrokerEntity;

  @OneToMany(() => FavoriteEntity, (fav) => fav.user)
  favorites: FavoriteEntity[];

  @OneToMany(() => BrokerFavoriteEntity, (brokerfav) => brokerfav.user)
  brokerFavorites: BrokerFavoriteEntity[];

  @OneToMany(() => SupportTicketEntity, (ticket) => ticket.responsedBy)
  supportTickets: SupportTicketEntity[];

  // added columns Tue 28 Oct 2025
  @Column({
    name: 'referral_code',
    type: 'varchar',
    nullable: true,
  })
  referralCode?: string | null;

  @Column({
    name: 'referred_by_user_id',
    type: 'int',
    nullable: true,
  })
  referredByUserId?: number | null;

  @OneToOne(() => PointWalletEntity, (wallet) => wallet.user, {
    eager: true,
  })
  pointWallet?: PointWalletEntity;

  // getters
  get isBroker() {
    return this.brokerStatus === BrokerStatus.APPROVED;
  }

  // @Expose()
  // get avatarUrl() {
  //   if (this.avatar) {
  //     return `${process.env.MINIO_URL}/${process.env.MINIO_BUCKET}/${this.avatar}`;
  //   }
  //   return null;
  // }
}
