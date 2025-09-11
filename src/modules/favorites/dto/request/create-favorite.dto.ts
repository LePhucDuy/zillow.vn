import { ApiProperty } from '@nestjs/swagger';
import { IsInt } from 'class-validator';

export class CreateFavoriteDto {
  @IsInt()
  @ApiProperty()
  propertyId: number;
}
