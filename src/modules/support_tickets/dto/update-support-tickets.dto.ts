import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class UpdateSupportTicketDto {
  @ApiProperty()
  @IsNotEmpty()
  responsedMessage: string;
}
