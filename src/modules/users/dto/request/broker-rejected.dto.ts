import { ApiProperty } from '@nestjs/swagger';
import { IsOptional } from 'class-validator';

export class BrokerRejectedDto {
  @ApiProperty({
    type: 'string',
    nullable: true,
    default: 'Chưa đủ thông tin',
  })
  @IsOptional()
  rejectedReason?: string;
}
