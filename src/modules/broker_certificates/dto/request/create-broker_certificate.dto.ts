import { BrokerDocumentType } from '@/shared/enums/broker-document-type';
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateBrokerCertificateDto {
  @ApiProperty()
  @IsOptional()
  url: string;

  @ApiProperty({
    enum: BrokerDocumentType,
  })
  @IsString()
  @IsNotEmpty()
  certificateType: BrokerDocumentType;
}
