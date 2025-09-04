import { PartialType } from '@nestjs/swagger';
import { CreateBrokerDto } from './create-broker.dto';
import { IsEnum, IsOptional } from 'class-validator';
import { Status } from '@/shared/enums/status.enum';

export class UpdateBrokerDto extends PartialType(CreateBrokerDto) {
  @IsEnum(Status)
  @IsOptional()
  ekybStatus?: Status;
}
