import { PasswordUtil } from '@/core/utils/password.util';
import { BrokerStatus } from '@/shared/enums/broker-status.enum';
import { Status } from '@/shared/enums/status.enum';
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  Between,
  DataSource,
  FindOptionsWhere,
  Not,
  Repository,
} from 'typeorm';
import { MinioClientService } from '../minio-client/minio-client.service';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';
import { BaseService } from '../shared/service/base.service';
import { PaginationService } from '../shared/service/pagination.service';
import { CountUserDto } from './dto/request/analytics.dto';
import { CreateUserDto } from './dto/request/create-user.dto';
import { UpdateUserDto } from './dto/request/update-user.dto';
import { CountUserResponseDto } from './dto/response/count-users.response.dto';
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
        relations: ['broker'],
        order: { createdAt: 'DESC' },
      },
    );
  }

  async findOneById(id: number): Promise<UserEntity> {
    const user = await this.userRepository.findOne({
      where: { id },
      relations: ['broker'],
    });

    if (!user) {
      throw new NotFoundException(`Người dùng với id ${id} không tồn tại`);
    }

    return user;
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
          avatar.originalname,
          `avatars/${id}`,
        );
        updatedUser.avatar = uploadedFile.fileName;
      }

      await repo.save(user);
      return user;
    });
  }
  async updateAvatar(
    id: number,
    input: Express.Multer.File,
  ): Promise<UserEntity> {
    const user = await this.userRepository.findOne({ where: { id } });

    if (!user) {
      throw new NotFoundException(`Người dùng với id ${id} không tồn tại`);
    }

    return this.dataSource.manager.transaction(async (entityManager) => {
      const avatar = input;
      const repo = entityManager.getRepository(UserEntity);

      if (avatar) {
        await this.minioClientService.deleteFile(user.avatar);
        const uploadedFile = await this.minioClientService.upload(
          avatar,
          avatar.originalname,
          `avatars/${id}`,
        );
        user.avatar = uploadedFile.fileName;
      }
      return await repo.save(user);
    });
  }

  async remove(id: number): Promise<void> {
    const result = await this.userRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Người dùng với id ${id} không tồn tại`);
    }
  }

  async ensureCitizenIdIsUnique(citizenId: string, id?: number) {
    const where: FindOptionsWhere<UserEntity> = {};

    if (id) {
      where.id = Not(id);
    }
    where.citizenId = citizenId;

    const existsUser = await this.findOne({
      where,
    });

    return !!existsUser;
  }
  private async findUserById(id: number): Promise<UserEntity> {
    const user = await this.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  async markStatusAsVerifiedFailed(userId: number): Promise<UserEntity> {
    return this.dataSource.transaction(async (manager) => {
      const user = await this.findUserById(userId);
      user.ekycStatus = Status.VERIFIED_FAILED;
      return manager.save(user);
    });
  }

  async findOneByPhone(phone: string): Promise<UserEntity | null> {
    return this.userRepository.findOne({
      where: { phone },
    });
  }
  async userCount(analyticsDto: CountUserDto): Promise<CountUserResponseDto[]> {
    const { year } = analyticsDto;
    const yearNumber = Number(year);

    if (isNaN(yearNumber) || yearNumber < 1900 || yearNumber > 2100) {
      throw new BadRequestException('Năm không hợp lệ.');
    }

    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = currentYear === yearNumber ? now.getMonth() + 1 : 12;

    const result: CountUserResponseDto[] = [];

    for (let month = 0; month < currentMonth; month++) {
      const startOfMonth = new Date(yearNumber, month, 1, 0, 0, 0, 0);
      const endOfMonth = new Date(yearNumber, month + 1, 0, 23, 59, 59, 999);

      const [total, directListings, ownerListings] = await Promise.all([
        this.userRepository.count({
          where: { createdAt: Between(startOfMonth, endOfMonth) },
        }),
        this.userRepository.count({
          where: {
            brokerStatus: BrokerStatus.APPROVED,
            createdAt: Between(startOfMonth, endOfMonth),
          },
        }),
        this.userRepository.count({
          where: {
            brokerStatus: Not(BrokerStatus.APPROVED),
            createdAt: Between(startOfMonth, endOfMonth),
          },
        }),
      ]);

      result.push({
        month: month + 1,
        ownerListings,
        directListings,
        total,
      });
    }

    return result;
  }
}
