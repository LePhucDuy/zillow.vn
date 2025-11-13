import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ChatRoomEntity } from './entities/chat-room.entity';
import { MessageEntity } from './entities/message.entity';
import { DeepPartial, MoreThan, Not, Repository } from 'typeorm';
import { UsersService } from '../users/users.service';
import { ChatRoomResponseDto } from './dto/response/chat-room-response.dto';
import { generatePublicImageUrl } from '@/core/utils/image.util';
import { BrokerType } from '@/shared/enums/broker-type.enum';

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

    // 🔍 Kiểm tra xem room giữa 2 user đã tồn tại chưa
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

    // 🧠 Lấy thông tin chi tiết của 2 user
    const [user1, user2] = await Promise.all([
      this.userService.findOneById(user1Id, {
        select: ['id', 'fullName', 'avatar'],
      }),
      this.userService.findOneById(user2Id, {
        select: ['id', 'fullName', 'avatar'],
      }),
    ]);

    if (!user1 || !user2) {
      throw new NotFoundException('Không tìm thấy thông tin người dùng');
    }

    const now = new Date().toISOString();

    // 🧩 Tạo room mới có đầy đủ thông tin user
    const newRoom = this.roomRepo.create({
      members: [
        {
          userId: user1.id,
          fullName: user1.fullName,
          avatar: generatePublicImageUrl(user1.avatarUrl || ''),
          joinedAt: now,
          lastMessage: null,
        },
        {
          userId: user2.id,
          fullName:
            user2.broker?.brokerType === BrokerType.ENTERPRISE
              ? user2.broker.companyName
              : user2.fullName,
          avatar: generatePublicImageUrl(user2.avatarUrl || ''),
          joinedAt: now,
          lastMessage: null,
        },
      ],
    } as DeepPartial<ChatRoomEntity>);

    await this.roomRepo.save(newRoom);
    return newRoom;
  }

  async storeMessage(roomId: string, senderId: number, content: string) {
    const room = await this.roomRepo.findOne({
      where: { id: roomId },
    });

    if (!room) {
      throw new BadRequestException('Không tìm thấy phòng');
    }

    const sender = await this.userService.findOneById(senderId, {
      select: ['id', 'fullName', 'avatar'],
    });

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
      select: {
        id: true,
        content: true,
        createdAt: true,
        sender: {
          id: true,
          fullName: true,
          avatar: true,
        },
      },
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
              fullName:
                user?.broker?.brokerType === BrokerType.ENTERPRISE
                  ? (user?.broker?.companyName ?? 'Công ty không xác định')
                  : (user?.fullName ?? 'Người dùng không xác định'),
              avatar: generatePublicImageUrl(user?.avatar) ?? null,
              lastMessage: m.lastMessage ?? null,
              lastMessageAt: m.lastMessageAt ?? null,
              lastReadAt: m.lastReadAt ?? null,
            };
          }),
        );

        const me = room.members.find((m) => m.userId === userId);
        const isUnread =
          me?.lastMessageAt &&
          (!me?.lastReadAt ||
            new Date(me.lastReadAt) < new Date(me.lastMessageAt));

        return {
          id: room.id,
          createdAt: room.createdAt.toISOString(),
          updatedAt: room.updatedAt.toISOString(),
          members: memberDetails,
          isUnread,
        };
      }),
    );

    return result;
  }

  async deleteRoomById(id: string): Promise<{ message: string }> {
    const room = await this.roomRepo.findOne({ where: { id } });

    if (!room) {
      throw new NotFoundException(`Chat room với id ${id} không tồn tại`);
    }

    await this.roomRepo.remove(room);

    return { message: `Chat room #${id} đã được xóa thành công` };
  }

  async markRoomAsRead(roomId: string, userId: number): Promise<void> {
    const now = new Date().toISOString();
    await this.roomRepo.query(
      `
      UPDATE chat_rooms
      SET members = (
        SELECT jsonb_agg(
          CASE
            WHEN (m->>'userId')::int = $2
              THEN jsonb_set(m, '{lastReadAt}', to_jsonb($3::text), true)
            ELSE m
          END
        )
        FROM jsonb_array_elements(members) AS m
      )
      WHERE id = $1
    `,
      [roomId, userId, now],
    );
  }

  async getRoomById(roomId: string): Promise<ChatRoomResponseDto> {
    const room = await this.roomRepo.findOne({ where: { id: roomId } });
    if (!room) throw new NotFoundException(`Room ${roomId} không tồn tại`);
    return {
      id: room.id,
      members: room.members.map((m) => ({
        userId: m.userId,
        fullName: m.fullName,
        avatar: m.avatar,
        lastMessage: m.lastMessage,
        lastMessageAt: m.lastMessageAt,
      })),
      createdAt: room.createdAt?.toISOString(),
      updatedAt: room.updatedAt?.toISOString(),
    };
  }

  async updateMemberAvatar(userId: number, newAvatar: string) {
    const rooms = await this.roomRepo
      .createQueryBuilder('room')
      .where(`members @> :member`, { member: JSON.stringify([{ userId }]) })
      .getMany();

    if (!rooms.length)
      return { success: true, message: 'Không có room nào để cập nhật' };

    for (const room of rooms) {
      const updatedMembers = room.members.map((m) =>
        m.userId === userId ? { ...m, avatar: newAvatar } : m,
      );

      await this.roomRepo.update(room.id, { members: updatedMembers });
    }

    return { success: true, updatedRooms: rooms.length };
  }

  async countUnreadRoomsByUser(userId: number): Promise<number> {
    const result = await this.roomRepo.query(
      `
    SELECT COUNT(*)::int AS unread_count
    FROM chat_rooms r,
         jsonb_array_elements(r.members) AS m
    WHERE (m->>'userId')::int = $1
      AND (m->>'lastMessageAt') IS NOT NULL
      AND (
        (m->>'lastReadAt') IS NULL
        OR (m->>'lastReadAt')::timestamptz < (m->>'lastMessageAt')::timestamptz
      );
    `,
      [userId],
    );

    return result[0]?.unread_count ?? 0;
  }
}
