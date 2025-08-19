import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, IsUrl } from 'class-validator';

export class CreateBrokerCertificateDto {
  @ApiProperty()
  @IsOptional()
  url: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  certificateType: string;
}
