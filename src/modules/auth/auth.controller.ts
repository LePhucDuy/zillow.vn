import {
  Controller,
  Post,
  UseGuards,
  Request,
  Body,
  Patch,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiTags } from '@nestjs/swagger';
import { LocalAuthGuard } from './guards/local-auth.guard';
import { Public } from '../shared/constant/meta-data';
import { LoginDto } from './dto/request/login.dto';
import { AuthResponseDto } from './dto/response/auth-response.dto';
import { CreateUserDto } from '../users/dto/request/create-user.dto';
import { UserResponseDto } from '../users/dto/response/user-response.dto';
import { UserRole } from '@/shared/enums/user.enum';
import { Status } from '@/shared/enums/status.enum';
import { UpdateUserDto } from '../users/dto/request/update-user.dto';
import { AuthEntity } from './entities/auth.entity';
import { CurrentUser } from '@/core/decorator/user.decorator';
import { UserEntity } from '../users/entities/user.entity';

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
  async signIn(@CurrentUser() user: UserEntity): Promise<AuthResponseDto> {
    return this.authService.signIn(user);
  }

  @Post('sign-up')
  @Public()
  @ApiOperation({ summary: 'User registration' })
  @ApiBody({
    type: CreateUserDto,
    description: 'User registration data',
  })
  async signUp(@Body() input: CreateUserDto): Promise<UserResponseDto> {
    const signupData = {
      ...input,
      role: UserRole.USER,
      status: Status.PENDING,
    };

    return this.authService.signUpUser(signupData);
  }

  @Patch('profile')
  @ApiOperation({ summary: 'Update current user profile' })
  @ApiBody({ type: UpdateUserDto, description: 'User update data' })
  @ApiBearerAuth()
  async updateCurrentUser(
    @CurrentUser() user: AuthEntity,
    @Body() updateUserDto: UpdateUserDto,
  ): Promise<UserResponseDto> {
    return this.authService.updateCurrentUser(user.id, updateUserDto);
  }
}
