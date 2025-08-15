import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { UserEntity } from '../users/entities/user.entity';
import { AuthResponseDto } from './dto/response/auth-response.dto';
import { AuthEntity } from './entities/auth.entity';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PasswordUtil } from '@/core/utils/password.util';
import { CreateUserDto } from '../users/dto/request/create-user.dto';
import { UpdateUserDto } from '../users/dto/request/update-user.dto';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name, { timestamp: true });
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    private readonly jwtService: JwtService,
    private readonly usersService: UsersService,
  ) {}

  signIn(user: UserEntity): AuthResponseDto {
    const payload: AuthEntity = {
      id: user.id,
      role: user.role,
      phone: user.phone,
    };

    const token = this.jwtService.sign(payload);
    this.logger.log(`User signed in: ${user.id}`);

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

    this.logger.log(`Checking user ${phone}`);
    this.logger.log(`Password match: ${isPasswordValid}`);

    return user;
  }

  private async findUserByPhone(phone: string): Promise<UserEntity | null> {
    return this.userRepository.findOne({
      where: { phone },
      relations: {
        province: true,
        ward: true,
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
}
