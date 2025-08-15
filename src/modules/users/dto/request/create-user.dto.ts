import { Gender } from '@/shared/enums/gender.enum';
import { Status } from '@/shared/enums/status.enum';
import { UserRole } from '@/shared/enums/user.enum';
import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsNotEmpty } from 'class-validator';

export class CreateUserDto {
  @ApiProperty()
  @IsNotEmpty()
  fullName: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsEnum(Gender)
  gender: Gender;

  @ApiProperty({
    required: false,
    default: null,
  })
  dateOfBirth?: Date;

  @ApiProperty({
    required: false,
    default: null,
  })
  citizenId?: string;

  @ApiProperty({
    required: false,
    default: null,
  })
  citizenIdIssueDate?: Date;

  @ApiProperty({
    required: false,
    default: null,
  })
  citizenIdIssuePlace?: string;

  @ApiProperty({
    required: false,
    default: null,
  })
  avatar?: string;

  @ApiProperty()
  @ApiProperty({
    default: 'email@exapmle.com',
    nullable: true,
  })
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
  })
  @IsNotEmpty()
  @IsEnum(UserRole)
  role: UserRole;

  @ApiProperty({
    required: false,
    default: null,
  })
  address?: string;

  @ApiProperty({
    required: false,
    default: null,
  })
  provinceCode?: string;

  @ApiProperty({
    required: false,
    default: null,
  })
  wardCode?: string;
}
