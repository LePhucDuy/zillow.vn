import { BaseResponseDto } from '@/core/interfaces/base.dto';
import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose } from 'class-transformer';

export interface IBrokerProfileResponseDto {
  id?: number;
  banner?: string;
  social?: Record<string, any>;
  description?: string;
  brokerId?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

@Exclude()
export class BrokerProfileResponseDto
  extends BaseResponseDto
  implements IBrokerProfileResponseDto
{
  @Expose()
  id?: number;

  @Expose()
  banner?: string;

  @Expose()
  description?: string;

  @Expose()
  brokerId?: number;

  @Expose()
  createdAt?: Date;

  @Expose()
  updatedAt?: Date;
}
