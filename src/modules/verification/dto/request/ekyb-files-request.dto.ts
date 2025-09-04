import { ApiProperty } from '@nestjs/swagger';

export class EkybFilesRequestDto {
  @ApiProperty({
    required: false,
    default: null,
  })
  brokerId?: number;

  @ApiProperty({
    format: 'binary',
    type: 'string',
    required: false,
  })
  citizenIdFront: Express.Multer.File[];

  @ApiProperty({
    format: 'binary',
    type: 'string',
    required: false,
  })
  citizenIdBack: Express.Multer.File[];

  @ApiProperty({
    format: 'binary',
    type: 'string',
    required: false,
  })
  license: Express.Multer.File[];
}
