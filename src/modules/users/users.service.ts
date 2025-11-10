import { PasswordUtil } from '@/core/utils/password.util';
import { BrokerStatus } from '@/shared/enums/broker-status.enum';
import { Status } from '@/shared/enums/status.enum';
import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { InjectRepository } from '@nestjs/typeorm';
import {
  Between,
  DataSource,
  FindOptionsWhere,
  ILike,
  In,
  Not,
  Repository,
} from 'typeorm';
import { MinioClientService } from '../minio-client/minio-client.service';
import { ReferralService } from '../referral/referral.service';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';
import { BaseService } from '../shared/service/base.service';
import { PaginationService } from '../shared/service/pagination.service';
import { CountUserDto } from './dto/request/count-user.dto';
import { CreateUserDto } from './dto/request/create-user.dto';
import { UpdateUserDto } from './dto/request/update-user.dto';
import { CountUserResponseDto } from './dto/response/count-users.response.dto';
import { UserEntity } from './entities/user.entity';
import { UserEkycVerifiedEvent } from './events/user-ekyc-verified.event';
import { UserRegisteredEvent } from './events/user-registered.event';
import { PropertyOwnersService } from '../property-owners/property-owners.service';
import { UserFilterDto } from './dto/request/user-filter.dto';

@Injectable()
export class UsersService extends BaseService<UserEntity> {
  private logger = new Logger(UsersService.name);

  constructor(
    private readonly dataSource: DataSource,
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    private readonly paginationService: PaginationService,
    private readonly minioClientService: MinioClientService,
    private readonly referralService: ReferralService,
    private readonly eventEmitter: EventEmitter2,
    private readonly propertyOwnersService: PropertyOwnersService,
  ) {
    super(userRepository);
  }

  private async ensureReferralCodeIsValid(code: string): Promise<number> {
    const referringUser = await this.referralService.validateReferralCode(code);
    if (!referringUser) {
      throw new BadRequestException('Mã giới thiệu không hợp lệ');
    }

    return referringUser.id;
  }

  async create(createUserDto: CreateUserDto): Promise<UserEntity> {
    createUserDto.password = await PasswordUtil.hash(createUserDto.password);
    createUserDto.referralCode =
      await this.referralService.generateNewReferralCode();

    if (createUserDto.referredCode) {
      createUserDto.referredByUserId = await this.ensureReferralCodeIsValid(
        createUserDto.referredCode,
      );
    }

    if (await this.isUserExist(createUserDto.email, createUserDto.phone)) {
      throw new ConflictException('Email hoặc số điện thoại đã đăng kí');
    }

    const user = await this.userRepository.save(createUserDto);
    this.eventEmitter.emit(
      UserRegisteredEvent.eventName,
      new UserRegisteredEvent(user.id, user.referredByUserId),
    );

    this.logger.log(`User registered: ${user.id}`);

    return user;
  }

  private async isUserExist(email: string, phone: string): Promise<boolean> {
    return await this.userRepository.exists({
      where: [{ email }, { phone }],
    });
  }

  async findAll(userFilterDto: UserFilterDto) {
    let where: any = undefined;

    if (userFilterDto.search) {
      where = [
        { fullName: ILike(`%${userFilterDto.search}%`) },
        { email: ILike(`%${userFilterDto.search}%`) },
        { phone: ILike(`%${userFilterDto.search}%`) },
      ];
    }

    return this.paginationService.paginate(this.userRepository, userFilterDto, {
      where,
      relations: ['broker'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOneById(
    id: number,
    options?: {
      select?: (keyof UserEntity)[];
      relations?: string[];
    },
  ): Promise<UserEntity> {
    const queryOptions: any = {
      where: { id },
      relations: options?.relations ?? ['broker'],
    };

    if (options?.select) {
      queryOptions.select = options.select;
    }

    const user = await this.userRepository.findOne(queryOptions);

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

    return this.dataSource.transaction(async (entityManager) => {
      const repo = entityManager.getRepository(UserEntity);
      const { avatar, ...rest } = input;

      let avatarPath = user.avatar;

      if (avatar) {
        if (user.avatar) {
          await this.minioClientService.deleteFile(user.avatar);
        }

        const uploadedFile = await this.minioClientService.upload(
          avatar,
          avatar.originalname,
          `avatars/${id}`,
        );

        avatarPath = uploadedFile.fileName;
      }

      await repo.update(id, {
        ...rest,
        avatar: avatarPath,
      });

      const updatedUser = await repo.findOne({ where: { id } });
      if (!updatedUser) {
        throw new InternalServerErrorException('Cập nhật người dùng thất bại');
      }

      return updatedUser;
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
  async userCountByYear({ year }: CountUserDto): Promise<CountUserResponseDto> {
    if (year === undefined || isNaN(year)) {
      throw new BadRequestException('Năm không hợp lệ.');
    }

    const allTotal = await this.userRepository.count();
    const pending = await this.userRepository.count({
      where: { brokerStatus: BrokerStatus.PENDING },
    });

    const monthDetail = await Promise.all(
      Array.from({ length: 12 }, async (_, i) => {
        const start = new Date(year, i, 1, 0, 0, 0);
        const end = new Date(year, i + 1, 0, 23, 59, 59, 999);

        const monthTotal = await this.userRepository.count({
          where: { createdAt: Between(start, end) },
        });

        return { month: i + 1, monthTotal };
      }),
    );

    return {
      allTotal,
      pending,
      monthDetail,
    };
  }

  kycSuccess(userId: number): void {
    this.logger.log(`KYC verification successful for user ID: ${userId}`);
    this.eventEmitter.emit(
      UserEkycVerifiedEvent.eventName,
      new UserEkycVerifiedEvent(userId),
    );
  }

  async findUserByCitizenId(citizenId: string): Promise<UserEntity> {
    const where: FindOptionsWhere<UserEntity> = {};

    where.citizenId = citizenId;

    const existsUser = await this.findOne({
      where,
    });

    if (!existsUser) {
      throw new NotFoundException(
        `Không thấy người dùng với số cccd: ${citizenId}`,
      );
    }

    return existsUser;
  }

  async findUsersByCitizenIds(citizenIds: string[]) {
    if (!citizenIds || citizenIds.length === 0) return [];
    return this.userRepository.find({
      where: { citizenId: In(citizenIds) },
    });
  }

  async findUsersByProperty(propertyId: number) {
    const owners =
      await this.propertyOwnersService.findOwnerByProperty(propertyId);
    if (!owners.length) return [];

    const citizenIds = owners
      .map((o) => o.cccd)
      .filter((id): id is string => !!id);

    if (citizenIds.length === 0) return [];

    const users = await this.findUsersByCitizenIds(citizenIds);

    return users;
  }
}
