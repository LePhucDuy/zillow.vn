import { Module } from '@nestjs/common';
import { ChatService } from './chat.service';
import { ChatController } from './chat.controller';
import { ChatGateway } from '../gateways/chat.gateway';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ChatRoomEntity } from './entities/chat-room.entity';
import { MessageEntity } from './entities/message.entity';
import { UsersModule } from '../users/users.module';
import { MessageSubscriber } from './subscribers/message.subscriber';

@Module({
  imports: [
    TypeOrmModule.forFeature([ChatRoomEntity, MessageEntity]),
    UsersModule,
  ],
  controllers: [ChatController],
  providers: [ChatService, ChatGateway, MessageSubscriber],
})
export class ChatModule {}
