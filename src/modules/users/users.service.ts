import { PasswordUtil } from '@/core/utils/password.util';
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { MinioClientService } from '../minio-client/minio-client.service';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';
import { BaseService } from '../shared/service/base.service';
import { PaginationService } from '../shared/service/pagination.service';
import { CreateUserDto } from './dto/request/create-user.dto';
import { UpdateUserDto } from './dto/request/update-user.dto';
import { UserEntity } from './entities/user.entity';

@Injectable()
export class UsersService extends BaseService<UserEntity> {
  constructor(
    private readonly dataSource: DataSource,
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    private readonly paginationService: PaginationService,
    private readonly minioClientService: MinioClientService,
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

  async update(id: number, input: UpdateUserDto): Promise<UserEntity> {
    const user = await this.userRepository.findOne({ where: { id } });

    if (!user) {
      throw new NotFoundException(`Người dùng với id ${id} không tồn tại`);
    }

    return this.dataSource.manager.transaction(async (entityManager) => {
      const { avatar, ...rest } = input;
      const repo = entityManager.getRepository(UserEntity);
      const updatedUser = repo.merge(user, rest);

      updatedUser.address = input.address || null;
      updatedUser.gender = input.gender || null;
      updatedUser.email = input.email || null;

      if (avatar) {
        await this.minioClientService.deleteFile(user.avatar);
        const uploadedFile = await this.minioClientService.upload(
          avatar,
          `avatars/${id}/${avatar.originalname}`,
        );
        updatedUser.avatar = uploadedFile.fileName;
      }

      await repo.save(updatedUser);
      return updatedUser;
    });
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
