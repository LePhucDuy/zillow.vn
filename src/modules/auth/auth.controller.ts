import { CurrentUser } from '@/core/decorator/user.decorator';
import { Status } from '@/shared/enums/status.enum';
import { UserRole } from '@/shared/enums/user.enum';
import {
  Body,
  Controller,
  Get,
  Patch,
  Post,
  SerializeOptions,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { Public } from '../shared/constant/meta-data';
import { CreateUserDto } from '../users/dto/request/create-user.dto';
import { UpdateUserDto } from '../users/dto/request/update-user.dto';
import {
  UserResponseDto,
  UserWithoutPassResponseDto,
} from '../users/dto/response/user-response.dto';
import { UserEntity } from '../users/entities/user.entity';
import { AuthService } from './auth.service';
import { ChangePasswordDto } from './dto/request/change-password.dto';
import { LoginDto } from './dto/request/login.dto';
import { AuthResponseDto } from './dto/response/auth-response.dto';
import { AuthEntity } from './entities/auth.entity';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { LocalAuthGuard } from './guards/local-auth.guard';

@Controller({
  path: 'auth',
  version: '1',
})
@ApiTags('Authentication')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @UseGuards(LocalAuthGuard)
  @Post('sign-in')
  @Public()
  @ApiOperation({ summary: 'User sign-in' })
  @ApiBody({
    type: LoginDto,
    description: 'Login credentials',
  })
  signIn(@CurrentUser() user: UserEntity): AuthResponseDto {
    return this.authService.signIn(user);
  }

  @Post('sign-up')
  @Public()
  @ApiOperation({ summary: 'User registration' })
  @ApiBody({
    type: CreateUserDto,
    description: 'User registration data',
  })
  @SerializeOptions({ type: UserEntity })
  async signUp(
    @Body() input: CreateUserDto,
  ): Promise<UserWithoutPassResponseDto> {
    const signupData = {
      ...input,
      role: UserRole.USER,
      status: Status.PENDING,
    };

    const user = await this.authService.signUpUser(signupData);

    return UserWithoutPassResponseDto.fromEntity(user);
  }

  @Patch('profile')
  @ApiBody({ type: UpdateUserDto })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('avatar'))
  async updateCurrentUser(
    @CurrentUser() user: AuthEntity,
    @Body() input: UpdateUserDto,
    @UploadedFile() avatar?: Express.Multer.File,
  ): Promise<UserWithoutPassResponseDto> {
    input.avatar = avatar;
    const auth = await this.authService.updateCurrentUser(user.id, input);
    return UserWithoutPassResponseDto.fromEntity(auth);
  }

  @Patch('profile/change-avatar')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('avatar'))
  async updateAvatarUser(
    @CurrentUser() user: AuthEntity,
    @UploadedFile() avatar?: Express.Multer.File,
  ): Promise<UserWithoutPassResponseDto> {
    if (!avatar) {
      throw new Error('Avatar file is required');
    }
    const auth = await this.authService.updateAvatartUser(user.id, avatar);
    return UserWithoutPassResponseDto.fromEntity(auth);
  }

  @Patch('profile/change-password')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  async changePassword(
    @CurrentUser() user: AuthEntity,
    @Body() input: ChangePasswordDto,
  ): Promise<boolean> {
    const response = await this.authService.changePassword(user.id, input);
    return !!response;
  }

  @Get('me')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  getProfile(@CurrentUser() user: AuthEntity): UserWithoutPassResponseDto {
    return UserWithoutPassResponseDto.fromEntity(user);
  }

  @Post('reset-password')
  @Public()
  @ApiOperation({ summary: 'Reset user password' })
  @ApiBody({
    type: Object,
    description: 'User phone number',
    examples: { example: { value: { phone: '0123456789' } } },
  })
  async resetPassword(@Body() body: { phone: string }) {
    return this.authService.resetPassword(body.phone);
  }
}
