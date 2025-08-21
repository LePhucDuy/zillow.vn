import { ApiProperty } from '@nestjs/swagger';
import { IsOptional } from 'class-validator';

export class AvatarUploadDto {
  @ApiProperty({
    type: 'string',
    format: 'binary',
    required: false,
  })
  @IsOptional()
  avatar?: Express.Multer.File;
}
