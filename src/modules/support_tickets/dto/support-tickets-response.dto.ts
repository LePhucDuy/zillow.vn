import { BaseResponseDto } from '@/core/interfaces/base.dto';
import { UserEntity } from '@/modules/users/entities/user.entity';
import { SupportTicketStatus } from '@/shared/enums/support-ticket.enum';
import { Exclude, Expose } from 'class-transformer';

@Exclude()
export class SupportTicketsResponseDto extends BaseResponseDto {
  @Expose()
  id: number;

  @Expose()
  name: string;

  @Expose()
  email: string;

  @Expose()
  phone: string;

  @Expose()
  message: string;

  @Expose()
  status: SupportTicketStatus;

  @Expose()
  responsedBy?: UserEntity;

  @Expose()
  responsedAt: Date;

  @Expose()
  responsedMessage: string;

  @Expose()
  createdAt: Date;
}
