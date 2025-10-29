import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateBrokerDto } from './create-broker.dto';
import { IsEnum, IsOptional } from 'class-validator';
import { Status } from '@/shared/enums/status.enum';

export class UpdateBrokerDto extends PartialType(CreateBrokerDto) {
  @IsEnum(Status)
  @IsOptional()
  @ApiProperty()
  ekybStatus?: Status;

  @ApiProperty({
    required: false,
    default: false,
  })
  @IsOptional()
  isPublic?: boolean;
}
