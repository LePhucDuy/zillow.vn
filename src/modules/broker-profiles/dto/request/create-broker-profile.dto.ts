import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNotEmpty } from 'class-validator';

export class CreateBrokerProfileDto {
  @ApiProperty({
    required: false,
  })
  @IsOptional()
  banner?: string;

  @ApiProperty({
    required: false,
  })
  @IsOptional()
  description?: string;

  @ApiProperty({})
  @IsNotEmpty({ message: 'brokerId là bắt buộc' })
  brokerId: number;
}
