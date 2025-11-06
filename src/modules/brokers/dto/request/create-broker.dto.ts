import { BrokerDocumentType } from '@/shared/enums/broker-document-type';
import { BrokerStatus } from '@/shared/enums/broker-status.enum';
import { BrokerType } from '@/shared/enums/broker-type.enum';
import { Status } from '@/shared/enums/status.enum';
import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEnum, IsNotEmpty, IsOptional, ValidateIf } from 'class-validator';

export class CreateBrokerDto {
  @ApiProperty({
    enum: BrokerType,
  })
  @IsEnum(BrokerType)
  brokerType: BrokerType;

  @ApiProperty({
    required: false,
    default: false,
  })
  @IsOptional()
  isPublic?: boolean;

  @ApiProperty()
  @IsOptional()
  slug?: string;

  @ApiProperty({
    required: false,
    nullable: true,
    default: null,
  })
  @ValidateIf((o) => o.brokerType === BrokerType.ENTERPRISE)
  @IsNotEmpty({ message: 'Company name is required for Enterprise broker' })
  companyName?: string;

  // @ApiProperty({
  //   required: false,
  //   nullable: true,
  // })
  // @ValidateIf((o) => o.brokerType === BrokerType.ENTERPRISE)
  // @IsNotEmpty({ message: 'Business license is required for Enterprise broker' })
  // businessLicenseUrl?: string;

  @ApiProperty({
    required: false,
    nullable: true,
    default: null,
  })
  @ValidateIf((o) => o.brokerType === BrokerType.ENTERPRISE)
  @IsNotEmpty({ message: 'Tax code is required for Enterprise broker' })
  taxCode?: string;

  @ApiProperty({
    required: false,
    nullable: true,
    default: null,
  })
  @IsOptional()
  address?: string;

  @ApiProperty({
    enum: BrokerDocumentType,
    isArray: true,
  })
  @IsNotEmpty()
  @Transform(({ value }) =>
    typeof value === 'string' ? value.split(',').map((v) => v.trim()) : value,
  )
  certificatesMetadata: BrokerDocumentType[];

  @ApiProperty({ type: 'string', format: 'binary', required: false })
  @Transform(({ value }) =>
    typeof value === 'string' ? value.split(',').map((v) => v.trim()) : value,
  )
  @IsOptional()
  banner?: any;

  @IsOptional()
  @IsEnum(Status)
  ekybStatus: Status;
}

export class CreateBrokerWithFilesDto extends CreateBrokerDto {
  @ApiProperty({
    type: 'array',
    items: {
      type: 'string',
      format: 'binary',
    },
  })
  files: any;
}
