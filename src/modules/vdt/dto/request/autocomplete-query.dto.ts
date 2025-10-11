import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class AutocompleteQueryDto {
  @ApiProperty({
    example: 'HỘ KINH DOANH V-A-L-L-E-Y L-I-G-H-T-S V-I-L-L-A, Phường 11, Thành phố Đà Lạt, Tỉnh Lâm Đồng, Việt Nam',
    description: 'Search query for address autocomplete',
  })
  @IsNotEmpty()
  @IsString()
  q: string;
}
