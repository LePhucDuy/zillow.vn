import { Gender } from '@/shared/enums/gender.enum';
import { UserRole } from '@/shared/enums/user.enum';
import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsDateString,
} from 'class-validator';

export class CreateUserDto {
  @ApiProperty()
  @IsNotEmpty()
  fullName: string;

  @ApiProperty({
    enum: Gender,
  })
  @IsEnum(Gender)
  @IsOptional()
  gender: Gender;

  @ApiProperty({
    required: false,
    default: null,
  })
  @IsOptional()
  @IsDateString()
  dateOfBirth?: string;

  @ApiProperty({
    required: false,
    default: null,
  })
  @IsOptional()
  citizenId?: string;

  @ApiProperty({
    required: false,
    default: null,
  })
  @IsOptional()
  @IsDateString()
  citizenIdIssueDate?: string;

  @ApiProperty({
    required: false,
    default: null,
  })
  @IsOptional()
  citizenIdIssuePlace?: string;

  @ApiProperty({
    required: false,
    default: null,
  })
  @IsOptional()
  avatar?: string;

  @ApiProperty({
    default: 'email@example.com',
    nullable: true,
  })
  @IsOptional()
  @IsEmail()
  email: string;

  @ApiProperty()
  @IsNotEmpty()
  phone: string;

  @ApiProperty()
  @IsNotEmpty()
  password: string;

  @ApiProperty({
    default: UserRole.USER,
    enum: UserRole,
  })
  @IsEnum(UserRole)
  @IsOptional()
  role: UserRole;

  @ApiProperty({
    required: false,
    default: null,
  })
  @IsOptional()
  address?: string;

  @ApiProperty({
    required: false,
    default: null,
  })
  @IsOptional()
  provinceCode?: string;

  @ApiProperty({
    required: false,
    default: null,
  })
  @IsOptional()
  wardCode?: string;

  // added Tue 28 Oct 2025
  @ApiProperty({
    required: false,
    default: null,
  })
  @IsOptional()
  referredCode?: string;

  @IsOptional()
  referralCode?: string;

  @IsOptional()
  referredByUserId?: number;
}
