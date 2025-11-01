import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { ChatService } from './chat.service';
import { CurrentUser } from '@/core/decorator/user.decorator';
import { UserEntity } from '../users/entities/user.entity';
import { ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller({
  path: 'chat',
  version: '1',
})
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
export class ChatController {
  constructor(private chatService: ChatService) {}

  @Post('room')
  async createOrGetRoom(
    @CurrentUser() user1: UserEntity,
    @Body() body: { user2Id: number },
  ) {
    const room = await this.chatService.findOrCreateRoom(
      user1.id,
      body.user2Id,
    );
    return room;
  }

  @Post('message')
  async sendMessage(
    @Body() body: { roomId: string; senderId: number; content: string },
  ) {
    return this.chatService.storeMessage(
      body.roomId,
      body.senderId,
      body.content,
    );
  }

  @Get('messages/:roomId')
  async getMessages(@Param('roomId') roomId: string) {
    return this.chatService.getMessages(roomId);
  }

  @Get('/chat-rooms')
  async getChatRooms(@CurrentUser() userId: UserEntity) {
    const rooms = await this.chatService.getChatRoomsForUser(userId.id);
    return rooms;
  }

  @Get('/count-unread/:userId')
  async getUnreadCount(@Param('userId', ParseIntPipe) userId: number) {
    const count = await this.chatService.countUnreadRoomsByUser(userId);
    return { userId, unreadCount: count };
  }

  @Delete(':id')
  async deleteChatRoom(@Param('id') id: string) {
    return await this.chatService.deleteRoomById(id);
  }
}
