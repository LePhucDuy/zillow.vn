import { ListingDocumentType } from '@/shared/enums/listing-document-type';
import { ListingStatus } from '@/shared/enums/listing-status.enum';
import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import {
  DataSource,
  EntityManager,
  FindManyOptions,
  Raw,
  Repository,
} from 'typeorm';
import { ListingDocumentFileService } from '../listing-documents/listing-document-file.service';
import { ListingDocumentsService } from '../listing-documents/listing-documents.service';
import { ListingMediaFilesService } from '../listing-media/listing-media-files.service';
import { ListingMediasService } from '../listing-media/listing-media.service';
import { CreatePropertyDto } from '../properties/dto/request/create-property.dto';
import { PropertyEntity } from '../properties/entities/property.entity';
import { PropertiesService } from '../properties/properties.service';
import { PaginationResult } from '../shared/interface/pagination-result.interface';
import { BaseService } from '../shared/service/base.service';
import { PaginationService } from '../shared/service/pagination.service';
import { UserEntity } from '../users/entities/user.entity';
import { CreateListingDto } from './dto/request/create-listing.dto';
import {
  ListingPaginateUserDto,
  ListingPaginateWithUserId,
} from './dto/request/listing-paginate.dto';
import { UpdateListingDto } from './dto/request/update-listing.dto';
import { ListingEntity } from './entities/listing.entity';
import { ListingsRegisteredEvent } from './events/listings-registered.event';
import { ListingsRemovedEvent } from './events/listings-removed.event';
import { buildRangeCondition } from './helpers/split-string.helper';
import { ListingSnapshotsService } from '../listing-snapshots/listing-snapshots.service';
import { log } from 'console';
import { ListingSnapshotEntity } from '../listing-snapshots/entities/listing-snapshot.entity';

@Injectable()
export class ListingsService extends BaseService<ListingEntity> {
  constructor(
    @InjectRepository(ListingEntity)
    private readonly listingRepository: Repository<ListingEntity>,
    private readonly propertiesService: PropertiesService,
    private readonly listingMediaService: ListingMediasService,
    private readonly listingMediaFilesService: ListingMediaFilesService,
    private readonly listingDocumentsService: ListingDocumentsService,
    private readonly listingDocumentFilesService: ListingDocumentFileService,
    private readonly dataSource: DataSource,
    private readonly eventEmitter: EventEmitter2,
    private readonly paginateService: PaginationService,
    private readonly listingSnapshotsService: ListingSnapshotsService,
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
    user: UserEntity,
    createListingDto: CreateListingDto,
    files: Array<Express.Multer.File>,
    authorizationDocument?: Express.Multer.File,
    legalDocument?: Express.Multer.File,
    rawListingData?: any,
  ): Promise<ListingEntity> {
    return this.executeWithTransaction(async (manager: EntityManager) => {
      const listingRepo = manager.getRepository(ListingEntity);
      const { property, ...listingData } = createListingDto;
      const listingInstance = listingRepo.create({
        ...listingData,
        user: { id: user.id },
        listingCategory: { id: createListingDto.listingCategory },
        status: ListingStatus.PENDING,
      });

      const listing = await listingRepo.save(listingInstance);
      const uploadedFiles = await this.listingMediaFilesService.uploadFile(
        files,
        listing,
      );
      await this.listingMediaService.createAfterUploadedFiles(
        listing,
        uploadedFiles,
        manager,
      );

      if (authorizationDocument) {
        const docFile =
          await this.listingDocumentFilesService.uploadDocumentFile(
            authorizationDocument,
            listing.id,
            ListingDocumentType.AUTHORIZATION,
          );
        await this.listingDocumentsService.create(
          {
            listingId: listing.id,
            fileType: ListingDocumentType.AUTHORIZATION,
            fileName: docFile.fileName,
          },
          manager,
        );
      }

      if (legalDocument) {
        const docFile =
          await this.listingDocumentFilesService.uploadDocumentFile(
            legalDocument,
            listing.id,
            ListingDocumentType.LEGAL,
          );
        await this.listingDocumentsService.create(
          {
            listingId: listing.id,
            fileType: ListingDocumentType.LEGAL,
            fileName: docFile.fileName,
          },
          manager,
        );
      }

      Logger.debug('New Listings', listing, uploadedFiles);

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
    filters?: ListingPaginateWithUserId,
  ) {
    if (!filters) return;

    findOpts.where = {
      ...(filters.priceRange && {
        price: buildRangeCondition(filters.priceRange),
      }),
      ...(filters.priceUnit && {
        priceUnit: filters.priceUnit,
      }),
      ...(filters.type && { listingType: filters.type }),
      property: {
        ...(filters.direction && { direction: filters.direction }),
        ...(filters.areaRange && {
          area: buildRangeCondition(filters.areaRange),
        }),
        ...(filters.provinceCode && {
          province: { code: filters.provinceCode },
        }),
        ...(filters.wardCode && {
          ward: { code: filters.wardCode },
        }),
      },
      ...((filters.listingCategoryId || filters.listingCategoryType) && {
        listingCategory: {
          ...(filters.listingCategoryId && { id: filters.listingCategoryId }),
          ...(filters.listingCategoryType && {
            type: filters.listingCategoryType,
          }),
        },
      }),
      ...(filters.userId && { user: { id: filters.userId } }),
      ...(filters.isFeature && { isFeatured: filters.isFeature }),
    };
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

  async paginatePublicListing(
    filters: ListingPaginateWithUserId,
  ): Promise<PaginationResult<ListingEntity>> {
    const findOpts = this.buildPaginationOptions(filters);
    findOpts.where = {
      ...findOpts.where,
      status: ListingStatus.APPROVED,
    };

    return this.paginateService.paginate(
      this.listingRepository,
      filters,
      findOpts,
    );
  }

  async paginate(
    filters: ListingPaginateWithUserId,
  ): Promise<PaginationResult<ListingEntity>> {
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

      await this.listingSnapshotsService.create({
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
    const listing = await this.findOneById(id);
    if (!listing)
      throw new NotFoundException(`Không thấy tin tức với mã ${id}`);
    return listing;
  }

  async findListingsBySlug(slug: string): Promise<ListingEntity[]> {
    const listings = await this.listingRepository.find({
      relations: [
        'property',
        'user',
        'medias',
        'listingCategory',
        'property.owners',
      ],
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
    const listing = await this.findOne({
      where: { id },
    });
    if (!listing) throw new NotFoundException();

    const snapshot = await this.listingSnapshotsService.findOne({
      where: { listing },
    });

    if (!snapshot) throw new NotFoundException();

    return this.executeWithTransaction(async (manager) => {
      if (status === ListingStatus.APPROVED) {
        return this.markAsApproved(manager, snapshot);
      } else if (status === ListingStatus.REJECTED) {
        return this.markAsRejected(manager, listing, rejectedReason || '');
      } else {
        listing.status = status;
        return manager.getRepository(ListingEntity).save(listing);
      }
    });
  }

  async isFirstListingForProperty(propertyId: number): Promise<boolean> {
    const count = await this.listingRepository.count({
      where: { propertyId, status: ListingStatus.APPROVED },
    });
    return count === 0;
  }

  async markAsApproved(
    manager: EntityManager,
    listingSnapshot: ListingSnapshotEntity,
  ): Promise<ListingEntity> {
    const repo = manager.getRepository(ListingEntity);
    const propertyDto = plainToInstance(
      CreatePropertyDto,
      listingSnapshot?.rawData as any,
    );

    let property = await this.ensurePropertyExist({
      uniqueIdentifier: propertyDto.uniqueIdentifier,
    });

    if (!property) {
      property = await this.propertiesService.create({
        ...propertyDto,
      });
    } else {
      property = await this.propertiesService.update(property.id, {
        ...propertyDto,
      });
    }

    const isFirstListing = await this.isFirstListingForProperty(property.id);
    await this.disabledListingFeaturedByPropertyId(property.id);

    return repo.save({
      id: listingSnapshot.listingId,
      status: ListingStatus.APPROVED,
      property: { id: property.id },
      isFeatured: true,
      isFirstListing,
    });
  }

  async disabledListingFeaturedByPropertyId(propertyId: number) {
    await this.listingRepository.update(
      { propertyId, isFeatured: true },
      { isFeatured: false },
    );
  }

  async markAsRejected(
    manager: EntityManager,
    listing: ListingEntity,
    reason: string,
  ): Promise<ListingEntity> {
    const repo = manager.getRepository(ListingEntity);
    return repo.save({
      id: listing.id,
      status: ListingStatus.REJECTED,
      rejectedReason: reason,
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
