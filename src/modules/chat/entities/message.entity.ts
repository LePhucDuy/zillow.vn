import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ChatRoomEntity } from './chat-room.entity';
import { UserEntity } from '@/modules/users/entities/user.entity';

@Entity('messages')
export class MessageEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => ChatRoomEntity)
  @JoinColumn({ name: 'room_id' })
  room: ChatRoomEntity;

  @ManyToOne(() => UserEntity)
  @JoinColumn({ name: 'sender_id' })
  sender: UserEntity;

  @Column({ type: 'text' })
  content: string;

  @Column({ default: 'text' })
  type: 'text' | 'link' | 'file' | 'image' | 'video';

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
