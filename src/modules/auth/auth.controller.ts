import { CurrentUser } from '@/core/decorator/user.decorator';
import { Status } from '@/shared/enums/status.enum';
import { UserRole } from '@/shared/enums/user.enum';
import {
  Body,
  Controller,
  Patch,
  Post,
  SerializeOptions,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Public } from '../shared/constant/meta-data';
import { CreateUserDto } from '../users/dto/request/create-user.dto';
import { UpdateUserDto } from '../users/dto/request/update-user.dto';
import { UserResponseDto } from '../users/dto/response/user-response.dto';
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
  async signUp(@Body() input: CreateUserDto): Promise<UserResponseDto> {
    const signupData = {
      ...input,
      role: UserRole.USER,
      status: Status.PENDING,
    };

    return this.authService.signUpUser(signupData);
  }

  @Patch('profile')
  @ApiBody({ type: UpdateUserDto })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  async updateCurrentUser(
    @CurrentUser() user: AuthEntity,
    @Body() updateUserDto: UpdateUserDto,
  ): Promise<UserResponseDto> {
    return this.authService.updateCurrentUser(user.id, updateUserDto);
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
}
