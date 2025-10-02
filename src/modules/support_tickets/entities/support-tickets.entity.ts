import { UserEntity } from '@/modules/users/entities/user.entity';
import { SupportTicketStatus } from '@/shared/enums/support-ticket.enum';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({
  name: 'support_tickets',
})
export class SupportTicketEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  phone: string;

  @Column()
  email: string;

  @Column()
  message: string;

  @Column()
  status: SupportTicketStatus;

  @ManyToOne(() => UserEntity, (user) => user.supportTickets, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  @JoinColumn({ name: 'responsed_by' })
  responsedBy?: UserEntity;

  @CreateDateColumn({
    name: 'responsed_at',
  })
  responsedAt: Date;

  @Column({ name: 'responsed_message' })
  responsedMessage: string;

  @CreateDateColumn({
    name: 'created_at',
  })
  createdAt: Date;

  @UpdateDateColumn({
    name: 'updated_at',
  })
  updatedAt?: Date;
}
