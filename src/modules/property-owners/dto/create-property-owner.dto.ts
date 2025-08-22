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
  propertyId: number;

  @IsDateString()
  @IsNotEmpty()
  ownershipStartDate: Date;

  @IsOptional()
  @IsDateString()
  ownershipEndDate?: Date;

  @IsOptional()
  @IsString()
  @Length(9, 24)
  cccd?: string;

  @IsOptional()
  @IsString()
  @Length(1, 128)
  fullName?: string;
}
