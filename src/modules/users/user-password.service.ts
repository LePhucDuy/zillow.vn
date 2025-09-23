import { PasswordUtil } from '@/core/utils/password.util';
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { UserEntity } from './entities/user.entity';

@Injectable()
export class UserPasswordService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}

  async verifyPassword(id: number, password: string): Promise<boolean> {
    const user = await this.userRepository.findOne({
      where: { id },
      select: ['password', 'id'],
    });
    if (!user) return false;
    return PasswordUtil.compare(password, user.password);
  }

  async updatePassword(id: number, password: string, manager?: EntityManager) {
    const repo = manager
      ? manager.getRepository(UserEntity)
      : this.userRepository;
    const user = await repo.findOne({ where: { id } });

    if (!user) {
      throw new NotFoundException(`Người dùng với id ${id} không tồn tại`);
    }

    user.password = await PasswordUtil.hash(password);
    await repo.save(user);

    return user;
  }
}
