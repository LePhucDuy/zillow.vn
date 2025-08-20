import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/request/create-user.dto';
import { UpdateUserDto } from './dto/request/update-user.dto';
import { PasswordUtil } from '@/core/utils/password.util';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './entities/user.entity';
import { Repository } from 'typeorm';
import { BaseService } from '../shared/service/base.service';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';
import { PaginationService } from '../shared/service/pagination.service';

@Injectable()
export class UsersService extends BaseService<UserEntity> {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    private readonly paginationService: PaginationService,
  ) {
    super(userRepository);
  }
  async create(createUserDto: CreateUserDto): Promise<UserEntity> {
    createUserDto.password = await PasswordUtil.hash(createUserDto.password);

    if (await this.isUserExist(createUserDto.email, createUserDto.phone))
      throw new ConflictException('Email hoặc số điện thoại đã đăng kí');

    return await this.userRepository.save(createUserDto);
  }

  private async isUserExist(email: string, phone: string): Promise<boolean> {
    return await this.userRepository.exists({
      where: [{ email }, { phone }],
    });
  }
  async findAll(paginationQuery: PaginationQueryDto) {
    return this.paginationService.paginate(
      this.userRepository,
      paginationQuery,
      {
        order: { createdAt: 'DESC' },
      },
    );
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.userRepository.findOne({ where: { id } });

    if (!user) {
      throw new NotFoundException(`Người dùng với id ${id} không tồn tại`);
    }
    const updatedUser = this.userRepository.merge(user, updateUserDto);
    await this.userRepository.save(updatedUser);

    return updatedUser;
  }

  async remove(id: number): Promise<void> {
    const result = await this.userRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Người dùng với id ${id} không tồn tại`);
    }
  }

  async verifyPassword(id: number, password: string): Promise<boolean> {
    const user = await this.userRepository.findOne({
      where: { id },
      select: ['password', 'id'],
    });
    if (!user) return false;
    return PasswordUtil.compare(password, user.password);
  }

  async updatePassword(id: number, password: string) {
    const user = await this.userRepository.findOne({ where: { id } });

    if (!user) {
      throw new NotFoundException(`Người dùng với id ${id} không tồn tại`);
    }

    user.password = await PasswordUtil.hash(password);
    await this.userRepository.save(user);

    return user;
  }
}
