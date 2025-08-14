import { LandTransactionType } from '@/shared/enums/land-transaction-type.enum';
import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty } from 'class-validator';

export class CreatePropertyTypeDto {
  @ApiProperty({
    default: 'Căn Hộ Chung Cư Cao Cấp',
    description: 'Tên loại bất động sản',
  })
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    default: 'can-ho-chung-cu-cao-cap',
    description: 'Slug của loại bất động sản',
  })
  @IsNotEmpty()
  slug: string;

  @ApiProperty({
    default: 'Mô tả loại bất động sản',
    description: 'Mô tả loại bất động sản',
    required: false,
  })
  description?: string;

  @ApiProperty({
    required: true,
  })
  @IsNotEmpty()
  @IsEnum(LandTransactionType)
  type: LandTransactionType;
}
