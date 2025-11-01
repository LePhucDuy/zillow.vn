import { BaseResponseDto } from '@/core/interfaces/base.dto';

class ChatMemberDto {
  userId: number;
  fullName: string;
  avatar: string | null;
  lastMessage: string | null;
  lastMessageAt: string | null;
}
export class ChatRoomResponseDto extends BaseResponseDto {
  id?: string;
  createdAt?: string;
  updatedAt?: string;
  members?: ChatMemberDto[];
}
