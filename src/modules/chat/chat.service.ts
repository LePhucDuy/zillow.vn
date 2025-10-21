import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ChatRoomEntity } from './entities/chat-room.entity';
import { MessageEntity } from './entities/message.entity';
import { DeepPartial, Repository } from 'typeorm';
import { UsersService } from '../users/users.service';
import { ChatRoomResponseDto } from './dto/response/chat-room-response.dto';

@Injectable()
export class ChatService {
  constructor(
    @InjectRepository(ChatRoomEntity)
    private roomRepo: Repository<ChatRoomEntity>,
    @InjectRepository(MessageEntity) private msgRepo: Repository<MessageEntity>,
    private readonly userService: UsersService,
  ) {}

  async findOrCreateRoom(user1Id: number, user2Id: number) {
    if (user1Id === user2Id) {
      throw new BadRequestException('Không thể nhắn với chính mình');
    }

    const room = await this.roomRepo
      .createQueryBuilder('room')
      .where(
        `EXISTS (
        SELECT 1 FROM jsonb_array_elements(room.members) AS m
        WHERE (m->>'userId')::int = :user1Id
      )
      AND EXISTS (
        SELECT 1 FROM jsonb_array_elements(room.members) AS m
        WHERE (m->>'userId')::int = :user2Id
      )`,
        { user1Id, user2Id },
      )
      .getOne();

    if (room) return room;

    const now = new Date().toISOString();

    const newRoom = this.roomRepo.create({
      members: [
        { userId: user1Id, joinedAt: now, lastMessage: null },
        { userId: user2Id, joinedAt: now, lastMessage: null },
      ],
    } as DeepPartial<ChatRoomEntity>);

    await this.roomRepo.save(newRoom);
    return newRoom;
  }

  async sendMessage(roomId: string, senderId: number, content: string) {
    const room = await this.roomRepo.findOne({
      where: { id: roomId },
    });

    if (!room) {
      throw new BadRequestException('Không tìm thấy phòng');
    }

    const sender = await this.userService.findOneById(senderId);
    if (!sender) throw new BadRequestException('Không tìm thấy người gửi');

    const msg = this.msgRepo.create({
      room,
      sender,
      content,
      type: 'text',
    });

    const saved = await this.msgRepo.save(msg);

    return saved;
  }

  async getMessages(roomId: string) {
    return this.msgRepo.find({
      where: { room: { id: roomId } },
      relations: ['sender'],
      order: { createdAt: 'ASC' },
    });
  }

  async getChatRoomsForUser(userId: number): Promise<ChatRoomResponseDto[]> {
    const rooms = await this.roomRepo.find();

    const filteredRooms = rooms.filter((r) =>
      r.members.some((m) => m.userId === userId),
    );

    const sorted = filteredRooms.sort((a, b) => {
      const aTime =
        a.members.find((m) => m.userId === userId)?.lastMessageAt ?? '';
      const bTime =
        b.members.find((m) => m.userId === userId)?.lastMessageAt ?? '';
      return new Date(bTime).getTime() - new Date(aTime).getTime();
    });

    const result = await Promise.all(
      sorted.map(async (room) => {
        const memberDetails = await Promise.all(
          room.members.map(async (m) => {
            const user = await this.userService.findOneById(m.userId);
            return {
              userId: m.userId,
              fullName: user?.fullName ?? '',
              avatar: user?.avatar ?? null,
              lastMessage: m.lastMessage ?? null,
              lastMessageAt: m.lastMessageAt ?? null,
            };
          }),
        );

        return {
          id: room.id,
          createdAt: room.createdAt.toISOString(),
          updatedAt: room.updatedAt.toISOString(),
          members: memberDetails,
        };
      }),
    );

    return result;
  }
}
