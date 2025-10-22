import {
  WebSocketGateway,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  WebSocketServer,
  WsException,
  MessageBody,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatService } from '../chat.service';

const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',')
  : ['http://localhost:7001'];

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
    console.log(
      'Client connected:',
      client.id,
      'origin:',
      client.handshake.headers.origin,
    );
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
    payload: { roomId: string; senderId: number; content: string },
  ) {
    const { roomId, senderId, content } = payload;

    const message = await this.chatService.storeMessage(
      roomId,
      senderId,
      content,
    );

    // Gửi cho tất cả, bao gồm sender
    this.server.to(roomId).emit('new_message', message);

    const updatedRoom = await this.chatService.getRoomById(roomId);
    this.server.to(roomId).emit('update_room_list', {
      ...updatedRoom,
      senderId,
    });

    const receiver = updatedRoom.members?.find((m) => m.userId !== senderId);

    if (receiver) {
      this.server.to(`user_${receiver.userId}`).emit('unread_message', {
        roomId,
        senderId,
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
  }
}
