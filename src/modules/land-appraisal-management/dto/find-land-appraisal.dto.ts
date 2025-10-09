import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class FindLandAppraisalDto {
  @ApiProperty({
    default: '79',
    description: 'Mã tỉnh/thành phố',
  })
  @IsString()
  provinceCode: string;

  @ApiProperty({
    default: 'Phường Chợ Quán',
    description: 'Tên đầy đủ phường/xã',
  })
  @IsString()
  ward: string;

  @ApiProperty({
    default: 'Nguyễn Văn Cừ',
    description: 'Tên đường',
  })
  @IsString()
  streetName: string;
}
