import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';
import { SupportTicketStatus } from '@/shared/enums/support-ticket.enum';

export class CreateSupportTicketDto {
  @ApiProperty()
  @IsNotEmpty()
  name: string;

  @ApiProperty()
  @IsNotEmpty()
  email: string;

  @ApiProperty()
  @IsNotEmpty()
  phone: string;

  @ApiProperty()
  @IsNotEmpty()
  message: string;

  @ApiProperty({ enum: SupportTicketStatus })
  @IsNotEmpty()
  status: SupportTicketStatus;
}
