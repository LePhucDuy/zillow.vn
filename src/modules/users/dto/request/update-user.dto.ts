import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsOptional } from 'class-validator';
import { UserRole } from '@/shared/enums/user.enum';
import { Gender } from '@/shared/enums/gender.enum';

export class UpdateUserDto {
  @ApiProperty({ required: false })
  @IsOptional()
  fullName?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsEnum(Gender)
  gender?: Gender;

  @ApiProperty({ required: false })
  @IsOptional()
  dateOfBirth?: Date;

  @ApiProperty({ required: false })
  @IsOptional()
  citizenId?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  citizenIdIssueDate?: Date;

  @ApiProperty({ required: false })
  @IsOptional()
  citizenIdIssuePlace?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  avatar?: string;

  @ApiProperty({
    required: false,
    default: 'email@example.com',
    nullable: true,
  })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({ required: false, default: UserRole.USER })
  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;

  @ApiProperty({ required: false })
  @IsOptional()
  address?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  provinceCode?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  wardCode?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  isBroker?: boolean;
}
