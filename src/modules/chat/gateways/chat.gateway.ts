import {
  WebSocketGateway,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  WebSocketServer,
  WsException,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatService } from '../chat.service';
import { Logger } from '@nestjs/common';

@WebSocketGateway({
  cors: {
    origin: ['http://localhost:2010'],
    methods: ['GET', 'POST'],
    credentials: true,
  },
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(private readonly chatService: ChatService) {}

  handleConnection(client: Socket) {
    // Logger.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    // Logger.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('join_room')
  handleJoinRoom(client: Socket, roomId: string) {
    client.join(roomId);
  }

  @SubscribeMessage('send_message')
  async handleSendMessage(
    client: Socket,
    payload: { roomId: string; senderId: number; content: string },
  ) {
    const { roomId, senderId, content } = payload;

    if (!roomId || !senderId || !content) {
      throw new WsException('Missing required fields');
    }

    const message = await this.chatService.sendMessage(
      roomId,
      senderId,
      content,
    );
    this.server.to(roomId).emit('new_message', message);
  }
}
