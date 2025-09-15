import { CreateListingDto } from './dto/request/create-listing.dto';
import { UpdateListingDto } from './dto/request/update-listing.dto';
import {
  Between,
  DataSource,
  EntityManager,
  FindManyOptions,
  FindOptionsWhere,
  Raw,
  Repository,
} from 'typeorm';
import { ListingEntity } from './entities/listing.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Injectable, NotFoundException } from '@nestjs/common';
import { PropertiesService } from '../properties/properties.service';
import { PropertyEntity } from '../properties/entities/property.entity';
import { BaseService } from '../shared/service/base.service';
import { ListingStatus } from '@/shared/enums/listing-status.enum';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { ListingsRegisteredEvent } from './events/listings-registered.event';
import { ListingMediaFilesService } from '../listing-media/listing-media-files.service';
import { ListingMediasService } from '../listing-media/listing-media.service';
import { ListingsRemovedEvent } from './events/listings-removed.event';
import {
  ListingPaginateAdminDto,
  ListingPaginateUserDto,
} from './dto/request/listing-paginate.dto';
import { PaginationResult } from '../shared/interface/pagination-result.interface';
import { PaginationService } from '../shared/service/pagination.service';
import { UserEntity } from '../users/entities/user.entity';
import { ProvinceEntity } from '../geography/entities/province.entity';
import { WardEntity } from '../geography/entities/ward.entity';
import { UpdateListingHistoriesService } from '../update-listing-histories/update-listing-histories.service';
import { ListingCategoryEntity } from '../listing-categories/entities/listing-category.entity';

@Injectable()
export class ListingsService extends BaseService<ListingEntity> {
  constructor(
    @InjectRepository(ListingEntity)
    private readonly listingRepository: Repository<ListingEntity>,
    private readonly propertiesService: PropertiesService,
    private readonly listingMediaService: ListingMediasService,
    private readonly listingMediaFilesService: ListingMediaFilesService,
    private readonly dataSource: DataSource,
    private readonly eventEmitter: EventEmitter2,
    private readonly paginateService: PaginationService,
    private readonly updateListingHistoriesService: UpdateListingHistoriesService,
  ) {
    super(listingRepository);
  }
  async executeWithTransaction<T = any>(
    callback: (manager: EntityManager) => Promise<T>,
  ) {
    return this.dataSource.transaction((manager) => callback(manager));
  }

  async ensurePropertyExist(identifier: {
    id?: number;
    uniqueIdentifier?: string;
  }): Promise<PropertyEntity | null> {
    if (!identifier.id && !identifier.uniqueIdentifier) return null;

    const where: any[] = [];
    if (identifier.id) where.push({ id: identifier.id });
    if (identifier.uniqueIdentifier)
      where.push({ uniqueIdentifier: identifier.uniqueIdentifier });

    return this.propertiesService.findOne({ where });
  }

  async create(
    createListingDto: CreateListingDto,
    files: Array<Express.Multer.File>,
    user: UserEntity,
  ): Promise<ListingEntity> {
    const property = await this.ensurePropertyExist({
      uniqueIdentifier: createListingDto.property?.uniqueIdentifier,
    });

    if (!property)
      throw new NotFoundException('Thông tin bất động sản không tồn tại');

    return this.executeWithTransaction(async (manager: EntityManager) => {
      const listingRepo = manager.getRepository(ListingEntity);

      const existingCount = await listingRepo.count({
        where: { propertyId: property.id },
      });

      await listingRepo.update(
        { propertyId: property.id, isFeatured: true },
        { isFeatured: false },
      );

      const listing = await listingRepo.save({
        ...createListingDto,
        property,
        listingCategory: { id: createListingDto.listingCategory },
        userId: user.id,
        isFirstListing: existingCount === 0,
        isFeatured: true,
      });

      const uploadedFiles = await this.listingMediaFilesService.uploadFile(
        files,
        listing,
      );

      await this.listingMediaService.createAfterUploadedFiles(
        listing,
        uploadedFiles,
        manager,
      );

      return listing;
    }).then((listing) => {
      // TODO: for notification system in future
      this.eventEmitter.emit(
        ListingsRegisteredEvent.name,
        new ListingsRegisteredEvent(listing.id),
      );
      return listing;
    });
  }

  private buildPaginationOptions(
    filters?: ListingPaginateUserDto,
  ): FindManyOptions<ListingEntity> {
    const findOpts: FindManyOptions<ListingEntity> = {
      relations: ['property', 'user', 'medias', 'listingCategory'],
      order: { createdAt: 'DESC' },
      where: {},
    };

    this.applyBaseFilters(findOpts, filters);

    if (filters?.keyword) {
      this.applySearchFilters(findOpts, filters.keyword);
    }

    if (filters?.sortBy) {
      findOpts.order = {
        [filters.sortBy]: filters.sortOrder ?? 'DESC',
      };
    }

    return findOpts;
  }

  private applyBaseFilters(
    findOpts: FindManyOptions<ListingEntity>,
    filters?: ListingPaginateAdminDto,
  ) {
    if (!filters) return;

    findOpts.where = {
      ...(filters.priceMin &&
        filters.priceMax && {
          price: Between(filters.priceMin, filters.priceMax),
        }),
      ...(filters.type && { listingType: filters.type }),
      property: {
        ...(filters.direction && { direction: filters.direction }),
        ...(filters.areaMin &&
          filters.areaMax && {
            area: Between(filters.areaMin, filters.areaMax),
          }),
        ...(filters.provinceCode && {
          province: {
            code: filters.provinceCode,
          } as FindOptionsWhere<ProvinceEntity>,
        }),
        ...(filters.wardCode && {
          ward: {
            code: filters.wardCode,
          } as FindOptionsWhere<WardEntity>,
        }),
      } as FindOptionsWhere<PropertyEntity>,
      ...((filters.listingCategoryId || filters.listingCategoryType) && {
        listingCategory: {
          ...(filters.listingCategoryId && { id: filters.listingCategoryId }),
          ...(filters.listingCategoryType && {
            type: filters.listingCategoryType,
          }),
        } as FindOptionsWhere<ListingCategoryEntity>,
      }),
      user: filters.userId
        ? ({ id: filters.userId } as FindOptionsWhere<UserEntity>)
        : undefined,
    } as FindOptionsWhere<ListingEntity>;
  }

  private applySearchFilters(
    findOpts: FindManyOptions<ListingEntity>,
    keyword: string,
  ) {
    const search = keyword.toLowerCase();

    findOpts.where = [
      {
        ...findOpts.where,
        description: Raw(
          (alias) =>
            `unaccent(LOWER(${alias})) LIKE unaccent(LOWER('%${search}%'))`,
        ),
      },
      {
        ...findOpts.where,
        property: {
          title: Raw(
            (alias) =>
              `unaccent(LOWER(${alias})) LIKE unaccent(LOWER('%${search}%'))`,
          ),
        },
      },
    ];
  }

  async paginate(
    filters: ListingPaginateAdminDto,
    user?: UserEntity,
  ): Promise<PaginationResult<ListingEntity>> {
    if (user) {
      filters.userId = user.id;
    }
    const findOpts = this.buildPaginationOptions(filters);

    return this.paginateService.paginate(
      this.listingRepository,
      filters,
      findOpts,
    );
  }

  async update(id: number, dto: UpdateListingDto, user: UserEntity) {
    const current = await this.findListingById(id);
    if (!current) throw new NotFoundException(`Listing #${id} không tồn tại`);

    const changes = this.extractChanges(current, dto);
    if (Object.keys(changes).length === 0) return current;

    return this.executeWithTransaction(async (manager) => {
      const repo = manager.getRepository(ListingEntity);
      const payload: any = this.pickDefined(dto);

      if (dto.listingCategoryId) {
        payload.listingCategory = { id: dto.listingCategoryId };
      }
      if (dto.propertyId) {
        payload.property = { id: dto.propertyId };
      }

      await repo.update({ id }, payload);

      const saved = await repo.findOne({
        where: { id },
        relations: ['user', 'property', 'medias'],
      });

      await this.updateListingHistoriesService.create({
        listingId: id,
        updatedById: user.id,
        updatedData: changes,
      });

      return saved!;
    });
  }

  private pickDefined<T extends Record<string, any>>(obj: T): Partial<T> {
    return Object.fromEntries(
      Object.entries(obj).filter(([, v]) => v !== undefined),
    ) as Partial<T>;
  }

  private extractChanges(
    listing: ListingEntity,
    dto: UpdateListingDto,
  ): Record<string, { old: any; new: any }> {
    const changes: Record<string, { old: any; new: any }> = {};
    for (const [key, newVal] of Object.entries(dto)) {
      if (newVal === undefined) continue;
      const oldVal = (listing as any)[key];
      if (oldVal !== newVal) {
        changes[key] = { old: oldVal, new: newVal };
      }
    }
    return changes;
  }

  async findOneById(id: number): Promise<ListingEntity | null> {
    const entity = await this.findOne({
      where: { id },
      relations: ['user', 'property', 'medias', 'property.owners'],
    });
    return entity;
  }

  async findListingById(id: number): Promise<ListingEntity | null> {
    const listing = this.findOneById(id);
    if (!listing)
      throw new NotFoundException(`Không thấy tin tức với mã ${id}`);
    return await listing;
  }

  async findListingsBySlug(slug: string): Promise<ListingEntity[]> {
    const listings = await this.listingRepository.find({
      relations: ['property', 'user', 'medias'],
      where: { property: { slug } },
    });

    if (!listings.length) {
      throw new NotFoundException(
        `Không tìm thấy listing nào cho property slug "${slug}"`,
      );
    }

    return listings;
  }

  async updateStatus(
    id: number,
    status: ListingStatus,
    rejectedReason?: string,
  ): Promise<ListingEntity> {
    const listing = await this.listingRepository.findOne({
      where: { id },
    });
    if (!listing) throw new NotFoundException();

    return this.executeWithTransaction(async (manager) => {
      return manager
        .getRepository(ListingEntity)
        .save({ id, status, rejectedReason: rejectedReason ?? null });
    });
  }

  async markAsFeatured(id: number): Promise<ListingEntity> {
    return this.executeWithTransaction(async (manager) => {
      const repo = manager.getRepository(ListingEntity);

      const listing = await repo.findOne({ where: { id } });
      if (!listing) throw new NotFoundException('Không tìm thấy tin');

      await repo.update(
        { propertyId: listing.propertyId },
        { isFeatured: false },
      );

      await repo.update(id, { isFeatured: true });

      const updatedListing = await repo.findOne({ where: { id } });
      if (!updatedListing)
        throw new NotFoundException('Không tìm thấy tin sau khi cập nhật');
      return updatedListing;
    });
  }

  async remove(id: number): Promise<void> {
    return this.executeWithTransaction(async (manager) => {
      await manager.getRepository(ListingEntity).delete(id);
    }).then(() => {
      this.eventEmitter.emit(
        ListingsRemovedEvent.name,
        new ListingsRemovedEvent(id),
      );
    });
  }
}
