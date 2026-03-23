import { PropertyUtil } from '@/core/utils/property.util';
import { ListingDocumentType } from '@/shared/enums/listing-document-type';
import { ListingStatus } from '@/shared/enums/listing-status.enum';
import { PriceUnit } from '@/shared/enums/price-unit.enun';
import { ListingSortBy } from '@/shared/enums/sort.enum';
import {
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import {
  DataSource,
  EntityManager,
  FindManyOptions,
  MoreThanOrEqual,
  Raw,
  Repository,
} from 'typeorm';
import { ProvinceEntity } from '../geography/entities/province.entity';
import { WardEntity } from '../geography/entities/ward.entity';
import { ListingDocumentFileService } from '../listing-documents/listing-document-file.service';
import { ListingDocumentsService } from '../listing-documents/listing-documents.service';
import { ListingMediaFilesService } from '../listing-media/listing-media-files.service';
import { ListingMediasService } from '../listing-media/listing-media.service';
import { ListingSnapshotEntity } from '../listing-snapshots/entities/listing-snapshot.entity';
import { ListingSnapshotsService } from '../listing-snapshots/listing-snapshots.service';
import { CreatePropertyDto } from '../properties/dto/request/create-property.dto';
import { PropertyInformationQueryDto } from '../properties/dto/request/property-information-query.dto';
import { PropertyEntity } from '../properties/entities/property.entity';
import { CreatePropertyOwnerDto } from '../property-owners/dto/request/create-property-owner.dto';
import { PropertyOwnerPropertyEntity } from '../property-owners/entities/property-owner-properties.entity';
import { PropertyOwnersService } from '../property-owners/property-owners.service';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';
import { PaginationResult } from '../shared/interface/pagination-result.interface';
import { BaseService } from '../shared/service/base.service';
import { PaginationService } from '../shared/service/pagination.service';
import { UserEntity } from '../users/entities/user.entity';
import { UsersService } from '../users/users.service';
import { CreateListingDto } from './dto/request/create-listing.dto';
import {
  ListingPaginateUserDto,
  ListingPaginateWithUserId,
} from './dto/request/listing-paginate.dto';
import { UpdateListingDto } from './dto/request/update-listing.dto';
import { ListingEntity } from './entities/listing.entity';
import { ListingsRegisteredEvent } from './events/listings-registered.event';
import { ListingsRemovedEvent } from './events/listings-removed.event';
import { ListingStatusEvent } from './events/listings-status.event';
import { ListingsUpdatedEvent } from './events/listings-updated.event';
import { buildRangeCondition } from './helpers/split-string.helper';

@Injectable()
export class ListingsService extends BaseService<ListingEntity> {
  constructor(
    @InjectRepository(ListingEntity)
    private readonly listingRepository: Repository<ListingEntity>,
    @Inject(forwardRef(() => ListingMediasService))
    private readonly listingMediaService: ListingMediasService,
    private readonly listingMediaFilesService: ListingMediaFilesService,
    private readonly listingDocumentsService: ListingDocumentsService,
    private readonly listingDocumentFilesService: ListingDocumentFileService,
    private readonly dataSource: DataSource,
    private readonly eventEmitter: EventEmitter2,
    private readonly paginateService: PaginationService,
    private readonly listingSnapshotsService: ListingSnapshotsService,
    private readonly propertyOwnersService: PropertyOwnersService,
    private readonly userService: UsersService,
  ) {
    super(listingRepository);
  }

  async executeWithTransaction<T = any>(
    callback: (manager: EntityManager) => Promise<T>,
  ) {
    return this.dataSource.transaction((manager) => callback(manager));
  }

  async ensurePropertyExist(
    identifier: { id?: number; uniqueIdentifier?: string },
    manager: EntityManager,
  ): Promise<PropertyEntity | null> {
    if (!identifier.id && !identifier.uniqueIdentifier) return null;

    const where: any[] = [];
    if (identifier.id) where.push({ id: identifier.id });
    if (identifier.uniqueIdentifier)
      where.push({ uniqueIdentifier: identifier.uniqueIdentifier });

    return manager.getRepository(PropertyEntity).findOne({ where });
  }

  async create(
    user: UserEntity,
    createListingDto: CreateListingDto,
    files: Array<Express.Multer.File>,
    authorizationDocument?: Express.Multer.File,
    legalDocument?: Express.Multer.File,
    featuredMedia?: Express.Multer.File,
    rawListingData?: any,
  ): Promise<ListingEntity> {
    return this.executeWithTransaction(async (manager: EntityManager) => {
      const listingRepo = manager.getRepository(ListingEntity);
      const { property, ...listingData } = createListingDto;

      const listingInstance = listingRepo.create({
        ...listingData,
        user: { id: user.id },
        property: createListingDto.property,
        listingCategory: { id: createListingDto.listingCategoryId },
        status: ListingStatus.PENDING,
      });

      const listing = await listingRepo.save(listingInstance);

      const mergedFiles = [
        ...files,
        ...(featuredMedia ? [{ ...featuredMedia, isFeatured: true }] : []),
      ];

      const uploadedFiles = await this.listingMediaFilesService.uploadFile(
        mergedFiles,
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
        rawListingData = {
          ...rawListingData,
          authorizationDocument: { fileName: docFile.fileName },
        };
      }

      // 📜 Upload giấy tờ pháp lý
      if (legalDocument) {
        const docFile =
          await this.listingDocumentFilesService.uploadDocumentFile(
            legalDocument,
            listing.id,
            ListingDocumentType.LEGAL,
          );
        rawListingData = {
          ...rawListingData,
          legalDocument: { fileName: docFile.fileName },
        };
      }

      return listing;
    }).then((listing) => {
      this.eventEmitter.emit(
        ListingsRegisteredEvent.name,
        new ListingsRegisteredEvent(listing.id, user.id, rawListingData),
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
      ...(filters.status && { status: filters.status }),
      ...(filters.updatedAt && {
        updatedAt: MoreThanOrEqual(new Date(filters.updatedAt)),
      }),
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
          address: Raw(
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
    if (Array.isArray(findOpts.where)) {
      findOpts.where = findOpts.where.map((cond) => ({
        ...cond,
        status: ListingStatus.APPROVED,
        isFeatured: true,
      }));
    } else {
      findOpts.where = {
        ...findOpts.where,
        status: ListingStatus.APPROVED,
        isFeatured: true,
      };
    }

    const result = await this.paginateService.paginate(
      this.listingRepository,
      filters,
      findOpts,
    );

    if (filters.sortBy === ListingSortBy.PRICE) {
      result.result.sort((a, b) => {
        const toMillion = (l: ListingEntity) =>
          l.priceUnit === PriceUnit.BILLION ? l.price * 1000 : l.price;
        const diff = toMillion(b) - toMillion(a);
        return filters.sortOrder === 'ASC' ? -diff : diff;
      });
    }

    return result;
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

  async update(
    id: number,
    dto: UpdateListingDto,
    user: UserEntity,
    files: Array<Express.Multer.File>,
    authorizationDocument?: Express.Multer.File,
    legalDocument?: Express.Multer.File,
    featuredMedia?: Express.Multer.File,
    rawListingData?: any,
  ) {
    return this.executeWithTransaction(async (manager) => {
      const repo = manager.getRepository(ListingEntity);

      let listing = await repo.findOne({
        where: { id },
        relations: ['user', 'property', 'medias'],
      });

      if (!listing) throw new NotFoundException(`Listing #${id} không tồn tại`);

      if (listing.status !== ListingStatus.PENDING) {
        listing.status = ListingStatus.REQUEST_UPDATED;
      }

      repo.merge(listing, dto);

      listing = await repo.save(listing);

      const filteredFiles = files.filter(
        (f) => !featuredMedia || f.originalname !== featuredMedia.originalname,
      );

      const mergedFiles = [
        ...filteredFiles,
        ...(featuredMedia ? [{ ...featuredMedia, isFeatured: true }] : []),
      ];

      const uploadedFiles = await this.listingMediaFilesService.uploadFile(
        mergedFiles,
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
        rawListingData = {
          ...rawListingData,
          authorizationDocument: {
            fileName: docFile.fileName,
          },
        };
      } else {
        const { authorizationDocumentFileName, ...restRawListingData } =
          rawListingData || {};
        rawListingData = {
          ...restRawListingData,
          authorizationDocument: {
            fileName: rawListingData.authorizationDocumentFileName,
          },
        };
      }

      if (legalDocument) {
        const docFile =
          await this.listingDocumentFilesService.uploadDocumentFile(
            legalDocument,
            listing.id,
            ListingDocumentType.LEGAL,
          );
        rawListingData = {
          ...rawListingData,
          legalDocument: {
            fileName: docFile.fileName,
          },
        };
      } else {
        const { legalDocumentFileName, ...restRawListingData } =
          rawListingData || {};
        rawListingData = {
          ...restRawListingData,
          legalDocument: {
            fileName: rawListingData.legalDocumentFileName,
          },
        };
      }

      return listing;
    }).then((listing) => {
      // TODO: for notification system in future
      this.eventEmitter.emit(
        ListingsUpdatedEvent.name,
        new ListingsUpdatedEvent(
          listing.id,
          user.id,
          rawListingData,
          listing.createdAt,
          listing.status,
        ),
      );
      return listing;
    });
  }

  async findOneById(id: number): Promise<ListingEntity | null> {
    return this.findOne({
      where: { id },
      relations: [
        'user',
        'property',
        'medias',
        'property.ownerConnections',
        'property.ownerConnections.owner',
        'listingCategory',
      ],
    });
  }

  async findListingById(
    id: number,
    relations: string[] = [],
  ): Promise<ListingEntity | null> {
    if (!relations) {
      const listing = await this.findOneById(id);
      if (!listing)
        throw new NotFoundException(`Không thấy tin tức với mã ${id}`);
      return listing;
    }

    return this.listingRepository.findOne({
      where: { id },
      relations,
    });
  }

  private buildFindOptions(slug: string): FindManyOptions<ListingEntity> {
    return {
      relations: [
        'property',
        'user',
        'user.broker',
        'medias',
        'listingCategory',
        'property.ownerConnections',
        'property.ownerConnections.owner',
      ],
      where: { property: { slug } },
      order: { createdAt: 'DESC' },
    };
  }

  async findListingsBySlug(slug: string): Promise<ListingEntity[]> {
    const listings = await this.listingRepository.find(
      this.buildFindOptions(slug),
    );

    if (!listings.length) {
      throw new NotFoundException(
        `Không tìm thấy listing nào cho property slug "${slug}"`,
      );
    }

    return listings;
  }

  async findListingByUniqueIdentifier(
    uniqueIdentifier: string,
  ): Promise<ListingEntity> {
    const listing = await this.listingRepository.findOne({
      relations: [
        'property',
        'user',
        'user.broker',
        'medias',
        'listingCategory',
        'property.ownerConnections',
        'property.ownerConnections.owner',
      ],
      where: { property: { uniqueIdentifier: uniqueIdentifier } },
      order: { createdAt: 'DESC' },
    });

    if (!listing) {
      throw new NotFoundException(
        `Không tìm thấy listing nào cho tờ thửa "${uniqueIdentifier}"`,
      );
    }

    return listing;
  }

  async findListingByAddress(
    provinceCode: string,
    wardCode: string,
    streetName: string,
  ) {
    const listing = await this.listingRepository.findOne({
      relations: [
        'property',
        'user',
        'user.broker',
        'medias',
        'listingCategory',
        'property.ownerConnections',
        'property.ownerConnections.owner',
      ],
      where: {
        property: {
          province: { code: provinceCode },
          ward: { code: wardCode },
          address: streetName,
        },
      },
      order: { createdAt: 'DESC' },
    });

    if (!listing) {
      throw new NotFoundException(
        `Không tìm thấy listing nào với thông tin mã tỉnh "${provinceCode}", mã quận "${wardCode}", tên đường "${streetName}"`,
      );
    }
    return listing;
  }

  async findListingByLocationGeometry(lat: number, lng: number) {
    const radius = 10; // meters

    const point = `SRID=4326;POINT(${lng} ${lat})`;

    const listing = await this.listingRepository
      .createQueryBuilder('listing')
      .leftJoinAndSelect('listing.property', 'property')
      .leftJoinAndSelect('listing.user', 'user')
      .leftJoinAndSelect('user.broker', 'broker')
      .leftJoinAndSelect('listing.medias', 'medias')
      .leftJoinAndSelect('listing.listingCategory', 'listingCategory')
      .leftJoinAndSelect('property.ownerConnections', 'ownerConnections')
      .leftJoinAndSelect('ownerConnections.owner', 'owner')
      .where(
        `ST_DWithin(
         property.location::geography,
         ST_GeomFromText(:point, 4326)::geography,
         :radius
       )`,
        { point, radius },
      )
      .orderBy('listing.createdAt', 'DESC')
      .getOne();

    if (!listing) {
      throw new NotFoundException(
        `Không tìm thấy tin đăng nào với tọa độ [${lat}, ${lng}]`,
      );
    }

    return listing;
  }

  async findFeatureListingByPropertyInformation(
    propertyInformationDto: PropertyInformationQueryDto,
  ) {
    const { uniqueIdentifier, provinceCode, wardCode, streetName, lat, lng } =
      propertyInformationDto;

    if (uniqueIdentifier && wardCode) {
      try {
        return await this.findListingByUniqueIdentifier(
          `${wardCode}_${uniqueIdentifier}`,
        );
      } catch (e) {
        if (!(e instanceof NotFoundException)) throw e;
      }
    }

    if (provinceCode && wardCode && streetName) {
      try {
        return await this.findListingByAddress(
          provinceCode,
          wardCode,
          streetName,
        );
      } catch (e) {
        if (!(e instanceof NotFoundException)) throw e;
      }
    }

    if (lat && lng) {
      try {
        return await this.findListingByLocationGeometry(lat, lng);
      } catch (e) {
        if (!(e instanceof NotFoundException)) throw e;
      }
    }

    throw new NotFoundException(
      `Không tìm thấy tin đăng nào với thông tin cung cấp.`,
    );
  }

  async paginateListingsBySlug(
    slug: string,
    paginationDto: PaginationQueryDto,
  ): Promise<PaginationResult<ListingEntity>> {
    return this.paginateService.paginate(
      this.listingRepository,
      paginationDto,
      this.buildFindOptions(slug),
    );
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

    const snapshot = await this.listingSnapshotsService.findLatestSnapshots(
      listing.id,
    );

    if (!snapshot) throw new NotFoundException();

    return this.executeWithTransaction(async (manager) => {
      if (status === ListingStatus.APPROVED) {
        return this.markAsApproved(snapshot);
      } else if (status === ListingStatus.REJECTED) {
        return this.markAsRejected(listing, rejectedReason || '');
      } else if (
        status === ListingStatus.FINISHED &&
        listing.status !== ListingStatus.APPROVED
      ) {
        throw new NotFoundException(
          'Chỉ có tin đăng đã được duyệt mới được hoàn thành',
        );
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
    listingSnapshot: ListingSnapshotEntity,
  ): Promise<ListingEntity> {
    return this.executeWithTransaction(async (manager) => {
      const listingRepo = manager.getRepository(ListingEntity);

      const propertyDto = plainToInstance(
        CreatePropertyDto,
        (listingSnapshot?.rawData as any)?.property ?? {},
      );
      const propertyOwnerDto = plainToInstance(
        CreatePropertyOwnerDto,
        (listingSnapshot?.rawData as any)?.propertyOwner ?? {},
      );

      const document = await this.listingDocumentsService.findByListingIdOrNull(
        listingSnapshot.listingId,
      );

      const legalDocument = (listingSnapshot?.rawData as any)?.legalDocument;
      const authorizationDocument = (listingSnapshot?.rawData as any)
        ?.authorizationDocument;
      if (!document) {
        if (legalDocument?.fileName) {
          await this.listingDocumentsService.create(
            {
              listingId: listingSnapshot.listingId,
              fileType: ListingDocumentType.LEGAL,
              fileName: legalDocument.fileName,
            },
            manager,
          );
        } else if (authorizationDocument?.fileName) {
          await this.listingDocumentsService.create(
            {
              listingId: listingSnapshot.listingId,
              fileType: ListingDocumentType.LEGAL,
              fileName: authorizationDocument.fileName,
            },
            manager,
          );
        }
      } else {
        if (legalDocument?.fileName) {
          await this.listingDocumentsService.updateByListingId(
            listingSnapshot.listingId,
            {
              listingId: listingSnapshot.listingId,
              fileType: ListingDocumentType.LEGAL,
              fileName: legalDocument.fileName,
            },
            manager,
          );
        } else if (authorizationDocument?.fileName) {
          await this.listingDocumentsService.updateByListingId(
            listingSnapshot.listingId,
            {
              listingId: listingSnapshot.listingId,
              fileType: ListingDocumentType.LEGAL,
              fileName: authorizationDocument.fileName,
            },
            manager,
          );
        }
      }

      const province = await manager.findOne(ProvinceEntity, {
        where: { code: propertyDto.provinceCode },
      });
      const ward = await manager.findOne(WardEntity, {
        where: { code: propertyDto.wardCode },
      });

      if (!province || !ward) {
        throw new Error('Province or ward not found');
      }

      const propertyRepo = manager.getRepository(PropertyEntity);

      const propertyData = PropertyUtil.buildPropertyData(
        propertyDto,
        province,
        ward,
      );

      await propertyRepo.upsert(propertyData, ['uniqueIdentifier']);

      const identifier = `${propertyDto.wardCode}_${propertyDto.uniqueIdentifier}`;

      const property = await propertyRepo.findOneOrFail({
        where: { uniqueIdentifier: identifier },
        relations: ['ownerConnections', 'ownerConnections.owner'],
      });

      if (property) {
        const owners = property.ownerConnections.map((c) => c.owner);
        let propertyOwner =
          owners.find((o) => o.cccd === propertyOwnerDto.cccd) ?? null;

        if (propertyOwner) {
          propertyOwner = await this.propertyOwnersService.update(
            propertyOwner.id,
            propertyOwnerDto,
            manager,
          );

          const ownerPropertyRepo = manager.getRepository(
            PropertyOwnerPropertyEntity,
          );

          const newConnection = ownerPropertyRepo.create({
            property: property,
            owner: propertyOwner,
            ownershipStartDate: propertyOwnerDto.ownershipStartDate,
            ownershipEndDate: propertyOwnerDto.ownershipEndDate ?? null,
          });

          await ownerPropertyRepo.save(newConnection);
        } else {
          const propertyOwner = await this.propertyOwnersService.create(
            {
              ...propertyOwnerDto,
              propertyId: property.id,
            },
            manager,
          );

          const ownerPropertyRepo = manager.getRepository(
            PropertyOwnerPropertyEntity,
          );

          const newConnection = ownerPropertyRepo.create({
            property: property,
            owner: propertyOwner,
            ownershipStartDate: propertyOwnerDto.ownershipStartDate,
            ownershipEndDate: propertyOwnerDto.ownershipEndDate ?? null,
          });

          await ownerPropertyRepo.save(newConnection);
        }
      }

      // 3. Xử lý listing
      const isFirstListing = await this.isFirstListingForProperty(property.id);
      await this.disabledListingFeaturedByPropertyId(property.id);

      return listingRepo.save({
        id: listingSnapshot.listingId,
        status: ListingStatus.APPROVED,
        property: { id: property.id },
        isFeatured: true,
        isFirstListing,
      });
    }).then((listing) => {
      this.eventEmitter.emit(
        ListingStatusEvent.name,
        new ListingStatusEvent(
          listingSnapshot.listingId,
          ListingStatus.APPROVED,
          '',
        ),
      );
      return listing;
    });
  }

  async disabledListingFeaturedByPropertyId(propertyId: number) {
    await this.listingRepository.update(
      { propertyId, isFeatured: true },
      { isFeatured: false },
    );
  }

  async markAsRejected(
    listing: ListingEntity,
    reason: string,
  ): Promise<ListingEntity> {
    return this.executeWithTransaction(async (manager) => {
      const repo = manager.getRepository(ListingEntity);
      return repo.save({
        id: listing.id,
        status: ListingStatus.REJECTED,
        rejectedReason: reason,
      });
    }).then((listing) => {
      // TODO: for notification system in future
      this.eventEmitter.emit(
        ListingStatusEvent.name,
        new ListingStatusEvent(listing.id, ListingStatus.REJECTED, reason),
      );
      return listing;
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

  async getBrokersByPropertyId(propertyId: number): Promise<ListingEntity[]> {
    const listings = await this.listingRepository.find({
      where: {
        propertyId,
        status: ListingStatus.APPROVED,
      },
      relations: ['user', 'user.broker'],
    });

    return listings;
  }

  async getRelatedListing(
    provinceCode: string,
    lat?: number,
    lng?: number,
    categoryId?: number,
  ): Promise<ListingEntity[]> {
    const radius = 10000; // 10km

    const qb = this.listingRepository
      .createQueryBuilder('listing')
      .leftJoinAndSelect('listing.user', 'user')
      .leftJoinAndSelect('user.broker', 'broker')
      .leftJoinAndSelect('listing.property', 'property')
      .leftJoinAndSelect('listing.medias', 'medias')
      .leftJoinAndSelect('listing.listingCategory', 'listingCategory')
      .where('listing.status = :status', { status: ListingStatus.APPROVED })
      .andWhere('property.provinceCode = :provinceCode', { provinceCode })
      .andWhere('listing.isFeatured = :isFeatured', { isFeatured: true });

    // lọc theo category nếu có
    if (categoryId) {
      qb.andWhere('listing.listingCategoryId = :categoryId', { categoryId });
    }

    // lọc theo lat/lng nếu có
    if (lat !== undefined && lng !== undefined) {
      qb.andWhere(
        `ST_DWithin(
        property.location::geography,
        ST_SetSRID(ST_MakePoint(:lng, :lat), 4326)::geography,
        :radius
      )`,
        { lat, lng, radius },
      )
        .addSelect(
          `ST_Distance(
          property.location::geography,
          ST_SetSRID(ST_MakePoint(:lng, :lat), 4326)::geography
        )`,
          'distance',
        )
        .orderBy('distance', 'ASC');
    } else {
      qb.orderBy('listing.createdAt', 'DESC');
    }

    return qb.take(10).getMany();
  }

  async getListingByBroker(
    userId: number,
    propertyId?: number,
  ): Promise<ListingEntity | null> {
    return this.findOne({
      where: {
        userId,
        propertyId,
        status: ListingStatus.APPROVED,
      },
      relations: ['property', 'user'],
    });
  }

  async findOneByOwner(cccd: string) {
    const user = await this.userService.findUserByCitizenId(cccd);

    const listing = this.getListingByBroker(user.id);

    return listing;
  }
}
