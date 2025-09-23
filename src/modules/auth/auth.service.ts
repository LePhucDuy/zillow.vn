import { PasswordUtil } from '@/core/utils/password.util';
import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto } from '../users/dto/request/create-user.dto';
import { UpdateUserDto } from '../users/dto/request/update-user.dto';
import { UserEntity } from '../users/entities/user.entity';
import { UserPasswordService } from '../users/user-password.service';
import { UsersService } from '../users/users.service';
import { ChangePasswordDto } from './dto/request/change-password.dto';
import { AuthResponseDto } from './dto/response/auth-response.dto';
import { AuthEntity } from './entities/auth.entity';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name, { timestamp: true });
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    private readonly jwtService: JwtService,
    private readonly usersService: UsersService,
    private readonly userPasswordService: UserPasswordService,
  ) {}

  signIn(user: UserEntity): AuthResponseDto {
    const payload: AuthEntity = {
      id: user.id,
      role: user.role,
      phone: user.phone,
    };

    const token = this.jwtService.sign(payload);

    return {
      user,
      token: token,
    };
  }

  async getMe(auth: AuthEntity): Promise<UserEntity> {
    const user = await this.usersService.findOne({
      where: { id: auth.id },
    });

    if (!user) {
      throw new UnauthorizedException('Can not find User');
    }

    return user;
  }

  async validateUser(
    phone: string,
    password: string,
    provinceCode?: string,
  ): Promise<UserEntity | null> {
    const user = await this.findUserByPhone(phone);

    if (!user) {
      return null;
    }

    if (provinceCode && user.provinceCode !== provinceCode) {
      return null;
    }

    const isPasswordValid = await PasswordUtil.compare(password, user.password);
    if (!isPasswordValid) {
      return null;
    }

    return user;
  }

  private async findUserByPhone(phone: string): Promise<UserEntity | null> {
    return this.userRepository.findOne({
      where: { phone },
      relations: {
        province: true,
        ward: true,
        broker: true,
      },
      loadEagerRelations: false,
    });
  }

  async signUpUser(createUserDto: CreateUserDto): Promise<UserEntity> {
    return this.usersService.create(createUserDto);
  }

  async updateCurrentUser(
    id: number,
    updateUserDto: UpdateUserDto,
  ): Promise<UserEntity> {
    return this.usersService.update(id, updateUserDto);
  }
  async updateAvatartUser(
    id: number,
    avatar: Express.Multer.File,
  ): Promise<UserEntity> {
    return this.usersService.updateAvatar(id, avatar);
  }

  async changePassword(
    id: number,
    input: ChangePasswordDto,
  ): Promise<UserEntity> {
    const isOldPasswordValid = await this.userPasswordService.verifyPassword(
      id,
      input.password,
    );

    if (!isOldPasswordValid) {
      throw new UnauthorizedException('Mật khẩu cũ không chính xác');
    }

    return this.userPasswordService.updatePassword(id, input.newPassword);
  }
}
