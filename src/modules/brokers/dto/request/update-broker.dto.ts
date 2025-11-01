import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { CreateBrokerDto } from './create-broker.dto';
import { IsEnum, IsOptional } from 'class-validator';
import { Status } from '@/shared/enums/status.enum';
import { UpdateBrokerProfileDto } from '@/modules/broker-profiles/dto/request/update-broker-profile.dto';

export class UpdateBrokerDto extends PartialType(CreateBrokerDto) {
  @IsEnum(Status)
  @IsOptional()
  @ApiPropertyOptional()
  ekybStatus?: Status;

  @ApiProperty({
    required: false,
    default: false,
  })
  @IsOptional()
  isPublic?: boolean;

  @ApiProperty(UpdateBrokerProfileDto)
  @IsOptional()
  brokerProfile?: UpdateBrokerProfileDto;
}
