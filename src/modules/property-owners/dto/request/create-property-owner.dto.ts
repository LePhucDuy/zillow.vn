import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsInt,
  IsOptional,
  IsNotEmpty,
  IsDateString,
  IsString,
  Length,
} from 'class-validator';

export class CreatePropertyOwnerDto {
  @IsInt()
  @IsNotEmpty()
  @Type(() => Number)
  @ApiProperty()
  propertyId: number;

  @IsDateString()
  @IsNotEmpty()
  @ApiProperty()
  ownershipStartDate: Date;

  @IsOptional()
  @IsDateString()
  @ApiProperty()
  ownershipEndDate?: Date;

  @IsOptional()
  @IsString()
  @Length(9, 24)
  @ApiProperty()
  cccd?: string;

  @IsOptional()
  @IsString()
  @Length(1, 128)
  @ApiProperty()
  fullName?: string;

  @IsOptional()
  @IsString()
  @ApiProperty()
  phone?: string;
}
