import { ApiProperty } from '@nestjs/swagger';

export class UploadFileDto {
  @ApiProperty({
    default: '79',
    description: 'Province code (e.g., 79 for Ho Chi Minh City)',
  })
  provinceCode: string;

  @ApiProperty({ type: 'string', format: 'binary' })
  file: any;
}
