import { Gender } from '@/shared/enums/gender.enum';
import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty } from 'class-validator';

export class UserProfileDto {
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
}
