import { PasswordUtil } from '@/core/utils/password.util';
import {
  BadRequestException,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { sample } from 'lodash';
import { DataSource, Repository } from 'typeorm';
import { NotificationService } from '../notification/notification.service';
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
    private readonly dataSource: DataSource,
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    private readonly jwtService: JwtService,
    private readonly usersService: UsersService,
    private readonly userPasswordService: UserPasswordService,
    private readonly notificationService: NotificationService,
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
        pointWallet: true,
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

    const isSamePassword = await this.userPasswordService.verifyPassword(
      id,
      input.newPassword,
    );

    if (isSamePassword) {
      throw new BadRequestException(
        'Mật khẩu mới không được trùng mật khẩu cũ',
      );
    }

    return this.userPasswordService.updatePassword(id, input.newPassword);
  }

  async resetPassword(phone: string) {
    const user = await this.usersService.findOneByPhone(phone);

    if (!user) {
      throw new UnauthorizedException(
        'Số điện thoại không tồn tại trong hệ thống',
      );
    }

    const newPassword = PasswordUtil.generateRandomPassword();
    interface NewPasswordMessage {
      (password: string): string;
    }

    const newPasswordMessages: NewPasswordMessage[] = [
      (password: string): string => `Mật khẩu mới của bạn là: ${password}`,
      (password: string): string => `Mật khẩu mới của bạn: ${password}`,
      (password: string): string =>
        `Tài khoản của bạn đã được cấp mật khẩu mới: ${password}`,
      (password: string): string => `Mật khẩu truy cập mới: ${password}`,
      (password: string): string =>
        `Mật khẩu mới của bạn đã được cập nhật: ${password}`,
      (password: string): string => `Đây là mật khẩu mới của bạn: ${password}`,
      (password: string): string =>
        `Đã thay đổi mật khẩu. Mật khẩu mới là: ${password}`,
      (password: string): string =>
        `Mật khẩu mới của bạn đã sẵn sàng: ${password}`,
      (password: string): string => `Mật khẩu mới cho tài khoản: ${password}`,
      (password: string): string =>
        `Hệ thống đã tạo mật khẩu mới cho bạn: ${password}`,
      (password: string): string =>
        `Xin chào, mật khẩu mới đã được cấp: ${password}`,
      (password: string): string =>
        `Mật khẩu mới đã được khởi tạo: ${password}`,
      (password: string): string =>
        `Chúc mừng, mật khẩu mới đã được tạo: ${password}`,
      (password: string): string =>
        `Mật khẩu mới: ${password}. Vui lòng không chia sẻ.`,
    ];
    const messageFnc = sample(newPasswordMessages);
    const messageToSend = messageFnc?.(newPassword);

    return await this.dataSource
      .transaction(async (manager) => {
        await this.userPasswordService.updatePassword(
          user.id,
          newPassword,
          manager,
        );
        this.logger.log(
          `User ${user.id} - ${user.phone} has reset password successfully`,
        );
        this.logger.log(
          `Sending new password to phone ${user.phone}: ${messageToSend}`,
        );
        const smsService = this.notificationService.getSmsOtpService();
        await smsService.send(user.phone, messageToSend!);

        return true;
      })
      .catch((error) => {
        this.logger.error(
          `Failed to reset password for user ${user.id} - ${user.phone}`,
          error.stack,
        );

        throw new BadRequestException(error.message || 'Reset password failed');
      });
  }
}
