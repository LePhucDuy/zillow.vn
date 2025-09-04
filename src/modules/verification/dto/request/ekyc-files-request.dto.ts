import { ApiProperty } from '@nestjs/swagger';

export class EkycFilesRequestDto {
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
  selfie: Express.Multer.File[];
}
