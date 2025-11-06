import { generateBrokerSlug } from '@/core/utils/string.util';
import { BrokerSort } from '@/shared/enums/broker-sort.enum';
import { BrokerStatus } from '@/shared/enums/broker-status.enum';
import { BrokerType } from '@/shared/enums/broker-type.enum';
import { Status } from '@/shared/enums/status.enum';
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { InjectRepository } from '@nestjs/typeorm';
import {
  DataSource,
  FindOptionsWhere,
  MoreThanOrEqual,
  Raw,
  Repository,
} from 'typeorm';
import { BrokerCertificateFilesService } from '../broker_certificates/broker-certificate-files.service';
import { BrokerCertificatesService } from '../broker_certificates/broker_certificates.service';
import { ListingsService } from '../listings/listings.service';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';
import { BaseService } from '../shared/service/base.service';
import { PaginationService } from '../shared/service/pagination.service';
import { UserEntity } from '../users/entities/user.entity';
import { UsersService } from '../users/users.service';
import { CreateBrokerDto } from './dto/request/create-broker.dto';
import { FiltersBrokerPaginateDto } from './dto/request/filter-broker.dto';
import { UpdateBrokerDto } from './dto/request/update-broker.dto';
import { BrokerEntity } from './entities/broker.entity';
import { BrokerRegisteredEvent } from './events/broker-registered.event';
import { BrokerRemovedEvent } from './events/broker-removed.event';
import { BrokerProfilesService } from '../broker-profiles/broker-profiles.service';
import { MinioClientService } from '../minio-client/minio-client.service';
import { generatePublicImageUrl } from '@/core/utils/image.util';
import { CreateBrokerProfileDto } from '../broker-profiles/dto/request/create-broker-profile.dto';
import { BrokerProfileEntity } from '../broker-profiles/entities/broker-profile.entity';

@Injectable()
export class BrokersService extends BaseService<BrokerEntity> {
  constructor(
    private readonly dataSource: DataSource,
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    private readonly userService: UsersService,
    @InjectRepository(BrokerEntity)
    private readonly brokerRepository: Repository<BrokerEntity>,
    private readonly paginationService: PaginationService,
    private readonly brokerCertificatesService: BrokerCertificatesService,
    private readonly brokerCertificateFilesService: BrokerCertificateFilesService,
    private readonly brokerProfileService: BrokerProfilesService,
    private readonly listingService: ListingsService,
    private readonly eventEmitter: EventEmitter2,
    private readonly minioClientService: MinioClientService,
  ) {
    super(brokerRepository);
  }

  async findOneByUserId(userId: number): Promise<BrokerEntity> {
    const broker = await this.brokerRepository.findOne({
      where: { userId },
      relations: ['brokerProfile'],
    });

    if (!broker) {
      throw new NotFoundException(`Mô giới với userId ${userId} không tồn tại`);
    }

    return broker;
  }

  async createIndividual(
    user: UserEntity,
    dto: CreateBrokerDto,
    files: Array<Express.Multer.File>,
  ): Promise<BrokerEntity> {
    // INFO: Create broker with type INDIVIDUAL
    return this.createBrokerWithType(user, dto, files);
  }

  async createEnterPrise(
    user: UserEntity,
    dto: CreateBrokerDto,
    files: Array<Express.Multer.File>,
  ): Promise<BrokerEntity> {
    // INFO: Create broker with type ENTERPRISE
    // may use different validation or processing
    return this.createBrokerWithType(user, dto, files);
  }

  private async createBrokerWithType(
    user: UserEntity,
    dto: CreateBrokerDto,
    files: Array<Express.Multer.File>,
    // brokerType: BrokerType,
  ): Promise<BrokerEntity> {
    return this.dataSource
      .transaction(async (entityManager) => {
        const brokerRepo = entityManager.getRepository(BrokerEntity);
        const userRepo = entityManager.getRepository(UserEntity);
        const { certificatesMetadata, ...restDto } = dto;

        const broker = await brokerRepo.save({ ...restDto, userId: user.id });

        user.brokerStatus = BrokerStatus.PENDING;
        await userRepo.save(user);

        const uploadedFiles =
          await this.brokerCertificateFilesService.uploadFile(files, broker);

        await this.brokerCertificatesService.createAfterUploadedFiles(
          broker,
          uploadedFiles,
          certificatesMetadata,
          entityManager,
        );

        return broker;
      })
      .then((broker) => {
        // TODO: for notification system in future
        this.eventEmitter.emit(
          BrokerRegisteredEvent.name,
          new BrokerRegisteredEvent(broker.id, user.id, user.fullName),
        );
        return broker;
      });
  }

  async updateIndividualBroker(userId: number, dto: UpdateBrokerDto) {
    return this.dataSource.transaction(async (manager) => {
      const broker = await manager.findOne(BrokerEntity, { where: { userId } });
      if (!broker) {
        throw new NotFoundException(
          `Mô giới với user id ${userId} không tồn tại`,
        );
      }
      manager.merge(BrokerEntity, broker, dto);
      const updatedBroker = await manager.save(broker);
      if (dto.brokerProfile) {
        await this.brokerProfileService.update(
          broker.brokerProfile.id,
          dto.brokerProfile,
          manager,
        );
      }
      return updatedBroker;
    });
  }
  async updateEnterpriseBroker(brokerId: number, dto: UpdateBrokerDto) {
    return this.dataSource.transaction(async (manager) => {
      const broker = await manager.findOne(BrokerEntity, {
        where: { id: brokerId },
      });
      if (!broker) {
        throw new NotFoundException(
          `Mô giới với user id ${brokerId} không tồn tại`,
        );
      }
      // broker.user.brokerStatus === BrokerStatus.APPROVED;
      manager.merge(BrokerEntity, broker, dto);
      const updatedBroker = await manager.save(broker);
      if (dto.brokerProfile) {
        await this.brokerProfileService.update(
          broker.brokerProfile.id,
          dto.brokerProfile,
          manager,
        );
      }
      return updatedBroker;
    });
  }

  async updateBroker(
    userId: number,
    dto: UpdateBrokerDto,
    banner?: Express.Multer.File,
  ) {
    return this.dataSource.transaction(async (manager) => {
      const broker = await manager.findOne(BrokerEntity, {
        where: { userId },
        relations: ['brokerProfile'],
      });

      if (!broker) {
        throw new NotFoundException(
          `Môi giới với user id ${userId} không tồn tại`,
        );
      }

      const user = await this.userService.findOne({ where: { id: userId } });
      if (!broker.slug) {
        broker.slug = generateBrokerSlug(
          user!.fullName,
          broker.id,
          broker.brokerProfile.id,
        );
      }

      manager.merge(BrokerEntity, broker, dto);
      const updatedBroker = await manager.save(broker);

      if (banner) {
        const currentBanner = broker.brokerProfile?.banner;
        if (currentBanner) {
          await this.minioClientService.deleteFile(currentBanner);
        }

        const uploadedBanner = await this.minioClientService.upload(
          banner,
          banner.originalname,
          `banners/${broker.id}`,
        );

        dto.brokerProfile = {
          ...dto.brokerProfile,
          banner: uploadedBanner.fileName,
        };
      }

      if (dto.brokerProfile) {
        const profile = await this.brokerProfileService.update(
          broker.id,
          dto.brokerProfile,
          manager,
        );
      }

      return updatedBroker;
    });
  }

  async uploadCertificates(
    userId: number,
    dto: UpdateBrokerDto,
    files: Array<Express.Multer.File>,
  ): Promise<BrokerEntity> {
    return this.dataSource.transaction(async (entityManager) => {
      const brokerRepo = entityManager.getRepository(BrokerEntity);
      const { certificatesMetadata } = dto;

      const broker = await brokerRepo.findOneBy({ userId });
      if (!broker) {
        throw new NotFoundException(`Không tìm thấy mô giới`);
      }

      const uploadedFiles = await this.brokerCertificateFilesService.uploadFile(
        files,
        broker,
      );

      await this.brokerCertificatesService.createAfterUploadedFiles(
        broker,
        uploadedFiles,
        certificatesMetadata!,
        entityManager,
      );

      return broker;
    });
  }

  async ensureNotRegisterBroker(id: number): Promise<boolean> {
    const user = await this.userService.findOne({ where: { id } });

    if (!user) {
      throw new NotFoundException(`Người dùng với ${id} không tìm thấy`);
    }

    return user.brokerStatus !== BrokerStatus.NOT_REGISTERED;
  }

  async approve(brokerId: number) {
    const broker = await this.brokerRepository.findOne({
      where: { id: brokerId },
      relations: ['user', 'brokerProfile'],
    });
    if (!broker) throw new NotFoundException();

    if (broker.brokerType === BrokerType.ENTERPRISE) {
      broker.ekybStatus = Status.VERIFIED;
    }

    const { user } = broker;
    user.brokerStatus = BrokerStatus.APPROVED;

    broker.slug = generateBrokerSlug(
      user.fullName,
      brokerId,
      broker.brokerProfile.id,
    );
    broker.isPublic = true;

    await this.userRepository.save(user);

    broker.rejectedReason = null;
    return this.brokerRepository.save(broker);
  }

  async reject(brokerId: number, rejectedReason?: string) {
    const broker = await this.brokerRepository.findOne({
      where: { id: brokerId },
      relations: ['user'],
    });

    if (!broker) throw new NotFoundException();

    broker.rejectedReason = rejectedReason || null;

    if (broker.brokerType === BrokerType.ENTERPRISE) {
      broker.ekybStatus = Status.REJECTED;
    }

    const { user } = broker;
    user.brokerStatus = BrokerStatus.REJECTED;
    await this.userRepository.save(user);

    return this.brokerRepository.save(broker);
  }

  async updateBrokerRating(brokerId: number, rating: number) {
    const broker = await this.brokerRepository.findOne({
      where: { id: brokerId },
      relations: ['user'],
    });

    if (!broker) throw new NotFoundException();

    broker.rating = rating || 0;
    return this.brokerRepository.save(broker);
  }

  async paginate(paginationQuery: PaginationQueryDto) {
    return this.paginationService.paginate(
      this.brokerRepository,
      paginationQuery,
    );
  }
  async paginatePublicBrokers(filters: FiltersBrokerPaginateDto) {
    const { keyword, provinceCode, rating, sortBy, page, perPage } = filters;

    const where: FindOptionsWhere<BrokerEntity> = {
      isPublic: true,
      user: {
        brokerStatus: BrokerStatus.APPROVED,
        ...(provinceCode ? { provinceCode } : {}),
      },
      ...(rating ? { rating: MoreThanOrEqual(rating) } : {}),
    };

    if (keyword) {
      where.user = {
        ...(where.user as object),
        fullName: Raw(
          (alias) =>
            `unaccent(lower(${alias})) ILIKE unaccent(lower('%${keyword}%'))`,
        ),
      };
    }

    const order: Record<string, 'DESC'> = {};

    if (sortBy === BrokerSort.RATING) {
      order.rating = 'DESC';
    } else {
      order.id = 'DESC';
    }

    return this.paginationService.paginate(
      this.brokerRepository,
      { page, perPage },
      {
        where,
        relations: ['user'],
        order,
      },
    );
  }

  async remove(id: number): Promise<void> {
    return this.dataSource
      .transaction(async (entityManager) => {
        const brokerRepo = entityManager.getRepository(BrokerEntity);
        const userRepo = entityManager.getRepository(UserEntity);

        const broker = await brokerRepo.findOne({ where: { id } });
        const result = await brokerRepo.delete(id);
        await userRepo.update(
          { id: broker?.userId },
          { brokerStatus: BrokerStatus.NOT_REGISTERED },
        );

        if (result.affected === 0) {
          throw new NotFoundException(`Mô giới với id ${id} không tồn tại`);
        }
      })
      .then(() => {
        this.eventEmitter.emit(
          BrokerRemovedEvent.name,
          new BrokerRemovedEvent(id),
        );
      });
  }

  async validateTaxIdNumber(taxCode: string): Promise<void> {
    const exists = await this.findOne({
      where: { taxCode },
    });

    if (exists) {
      throw new ConflictException('Mã số thuế đã tồn tại');
    }
  }

  async getBrokersUploadListingsByPropertyId(
    propertyId: number,
  ): Promise<UserEntity[]> {
    const listings =
      await this.listingService.getBrokersByPropertyId(propertyId);
    const users = listings
      .map((l) => l.user)
      .filter((u): u is UserEntity => !!u);

    const uniqueUsers = Array.from(
      new Map(users.map((u) => [u.id, u])).values(),
    );

    return uniqueUsers;
  }

  async findOneBySlug(slug: string): Promise<BrokerEntity> {
    const broker = await this.brokerRepository.findOne({
      where: { slug, isPublic: true },
      relations: ['user', 'brokerProfile'],
    });
    if (!broker) {
      throw new NotFoundException(`Mô giới với slug ${slug} không tồn tại`);
    }

    broker.brokerProfile.banner = generatePublicImageUrl(
      broker.brokerProfile.banner || '',
    );

    return broker;
  }

  async markIsPublic(brokerId: number, isPublic: boolean) {
    const broker = await this.brokerRepository.findOne({
      where: { id: brokerId },
    });

    if (!broker) {
      throw new NotFoundException(`Mô giới với id ${brokerId} không tồn tại`);
    }
    broker.isPublic = isPublic;
    return this.brokerRepository.save(broker);
  }

  async initializeMissingProfiles(): Promise<number> {
    const brokers = await this.brokerRepository.find({
      relations: ['brokerProfile'],
    });

    // 1️⃣ Broker chưa có profile
    const missingProfiles = brokers.filter((b) => !b.brokerProfile);

    // 2️⃣ Broker đã có profile nhưng chưa có slug
    const brokersWithoutSlug = brokers.filter(
      (b) => !b.slug && b.brokerProfile,
    );

    // Nếu không có broker nào cần xử lý thì dừng
    if (!missingProfiles.length && !brokersWithoutSlug.length) return 0;

    // --- Tạo profile cho broker còn thiếu ---
    let createdProfiles: BrokerProfileEntity[] = [];
    if (missingProfiles.length) {
      const dtos = missingProfiles.map((broker) => ({
        brokerId: broker.id,
        banner: '',
        description: '',
      }));

      createdProfiles = await this.brokerProfileService.createMany(dtos);
    }

    // --- Gộp 2 nhóm brokers cần tạo slug ---
    const allToGenerateSlug = [
      ...missingProfiles.map((b, i) => ({
        broker: b,
        profile: createdProfiles[i],
      })),
      ...brokersWithoutSlug.map((b) => ({
        broker: b,
        profile: b.brokerProfile,
      })),
    ];

    // --- Tạo slug cho tất cả các broker chưa có ---
    for (const { broker, profile } of allToGenerateSlug) {
      const user = await this.userService.findOne({
        where: { id: broker.userId },
      });

      const slug = generateBrokerSlug(user!.fullName, broker.id, profile.id);

      await this.brokerRepository.update(broker.id, {
        slug,
        isPublic: true,
      });
    }

    return allToGenerateSlug.length;
  }
}
