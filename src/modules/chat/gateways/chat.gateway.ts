import { generatePublicImageUrl } from '@/core/utils/image.util';
import {
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatService } from '../chat.service';

const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',')
  : ['*'];

@WebSocketGateway({
  cors: {
    origin: allowedOrigins,
    methods: ['GET', 'POST'],
    credentials: true,
  },
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(private readonly chatService: ChatService) {}

  handleConnection(client: Socket) {
    // console.log(
    //   'Client connected:',
    //   client.id,
    //   'origin:',
    //   client.handshake.headers.origin,
    // );
  }

  handleDisconnect(client: Socket) {
    // Logger.log(`Client disconnected: ${client.id}`);
  }

  /** Khi client join room */
  @SubscribeMessage('join_room')
  handleJoinRoom(client: Socket, roomId: string) {
    client.join(roomId);
  }

  @SubscribeMessage('join_user')
  handleJoinUser(client: Socket, userId: number) {
    if (userId) {
      client.join(`user_${userId}`);
    }
  }

  @SubscribeMessage('send_message')
  async handleSendMessage(
    client: Socket,
    payload: {
      roomId: string;
      senderId: number;
      content: string;
      avatar: string;
    },
  ) {
    const { roomId, senderId, content, avatar } = payload;

    await this.chatService.updateMemberAvatar(
      senderId,
      generatePublicImageUrl(avatar),
    );

    const message = await this.chatService.storeMessage(
      roomId,
      senderId,
      content,
    );

    // Gửi cho tất cả, bao gồm sender
    this.server.to(roomId).emit('new_message', {
      ...message,
      sender: {
        ...message.sender,
        avatarUrl: generatePublicImageUrl(avatar),
      },
    });

    const updatedRoom = await this.chatService.getRoomById(roomId);

    updatedRoom.members = updatedRoom.members?.map((m) => ({
      ...m,
      avatar: m.avatar ? generatePublicImageUrl(m.avatar) : null,
    }));

    this.server.to(roomId).emit('update_room_list', {
      ...updatedRoom,
      senderId,
    });

    const receiver = updatedRoom.members?.find((m) => m.userId !== senderId);

    if (receiver) {
      // 🔹 Cập nhật số lượng tin chưa đọc của người nhận
      const unreadCount = await this.chatService.countUnreadRoomsByUser(
        receiver.userId,
      );

      // Gửi event riêng cho user nhận
      this.server.to(`user_${receiver.userId}`).emit('update_unread_count', {
        userId: receiver.userId,
        unreadCount,
        roomId,
      });
    }

    // Gửi lại cho sender để sync UI
    client.emit('update_room_list', { ...updatedRoom, senderId });
  }

  @SubscribeMessage('mark_as_read')
  async handleMarkAsRead(
    @MessageBody() payload: { roomId: string; userId: number },
  ) {
    await this.chatService.markRoomAsRead(payload.roomId, payload.userId);

    this.server.to(payload.roomId).emit('room_read', {
      roomId: payload.roomId,
      userId: payload.userId,
    });

    const unreadCount = await this.chatService.countUnreadRoomsByUser(
      payload.userId,
    );

    this.server.to(`user_${payload.userId}`).emit('update_unread_count', {
      userId: payload.userId,
      unreadCount,
    });
  }
}
