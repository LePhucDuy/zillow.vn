import {
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { ListingEntity } from '@/modules/listings/entities/listing.entity';
import { ListingMediaEntity } from './entities/listing-media.entity';
import { UpdateListingMediaDto } from './dto/request/update-listing-media.dto';
import { PaginationService } from '@/modules/shared/service/pagination.service';
import { PaginationQueryDto } from '@/modules/shared/dto/pagination-query.dto';
import { CreateListingMediaDto } from './dto/request/create-listing-media.dto';
import { ListingMediaType } from '@/shared/enums/listing-media-type.enum';
import { ListingsService } from '@/modules/listings/listings.service';
import { MinioClientService } from '../minio-client/minio-client.service';

@Injectable()
export class ListingMediasService {
  constructor(
    @InjectRepository(ListingMediaEntity)
    private readonly listingMediaRepository: Repository<ListingMediaEntity>,
    @Inject(forwardRef(() => ListingsService))
    private readonly listingService: ListingsService,
    private readonly paginationService: PaginationService,
    private readonly minioClientService: MinioClientService,
  ) {}

  private async ensureListingExist(id: number): Promise<ListingEntity> {
    const listing = await this.listingService.findOne({ where: { id } });
    if (!listing) throw new NotFoundException(`Listing ${id} không tồn tại`);
    return listing;
  }

  async create(dto: CreateListingMediaDto) {
    await this.ensureListingExist(dto.listingId);
    const media = this.listingMediaRepository.create({
      ...dto,
      listing: { id: dto.listingId },
    });
    return this.listingMediaRepository.save(media);
  }

  async createAfterUploadedFiles(
    listing: ListingEntity,
    uploadedFiles: Array<{
      url: string;
      originalName: string;
      mimeType: string;
      size: number;
      type: ListingMediaType;
      isFeatured?: boolean;
    }>,
    entityManager?: EntityManager,
  ) {
    const repo = entityManager
      ? entityManager.getRepository(ListingMediaEntity)
      : this.listingMediaRepository;

    const uniqueFilesMap = new Map<string, (typeof uploadedFiles)[0]>();
    uploadedFiles.forEach((file) => {
      if (!uniqueFilesMap.has(file.url)) {
        uniqueFilesMap.set(file.url, {
          ...file,
          isFeatured: !!file.isFeatured,
        });
      } else if (file.isFeatured) {
        uniqueFilesMap.get(file.url)!.isFeatured = true;
      }
    });

    const medias: CreateListingMediaDto[] = Array.from(
      uniqueFilesMap.values(),
    ).map((file) => ({
      listingId: listing.id,
      url: file.url,
      originalName: file.originalName,
      mimeType: file.mimeType,
      size: file.size,
      type: file.type,
      isFeatured: !!file.isFeatured,
    }));

    const newFeatured = medias.find((m) => m.isFeatured);

    if (newFeatured) {
      const oldFeatured = await repo.findOne({
        where: { listing: { id: listing.id }, isFeatured: true },
      });

      if (oldFeatured && oldFeatured.url !== newFeatured.url) {
        await repo.delete({ id: oldFeatured.id });

        try {
          await this.minioClientService.deleteFile(oldFeatured.url);
        } catch (err) {
          console.warn('Không thể xoá ảnh featured cũ:', err.message);
        }
      }

      medias.forEach((m) => {
        if (m.url !== newFeatured.url) m.isFeatured = false;
      });
    }

    return this.createMany(listing.id, medias, entityManager);
  }

  async createMany(
    listingId: number,
    dtos: CreateListingMediaDto[],
    entityManager?: EntityManager,
  ) {
    const medias = dtos.map((dto) => ({
      type: dto.type,
      url: dto.url,
      originalName: dto.originalName,
      mimeType: dto.mimeType,
      size: dto.size,
      listing: { id: listingId },
      isFeatured: dto.isFeatured,
    }));

    if (entityManager) {
      return entityManager.save(ListingMediaEntity, medias);
    }

    return this.listingMediaRepository.save(medias);
  }

  async paginate(paginationQuery: PaginationQueryDto) {
    return this.paginationService.paginate(
      this.listingMediaRepository,
      paginationQuery,
    );
  }

  async findOne(id: number) {
    const media = await this.listingMediaRepository.findOne({ where: { id } });
    if (!media) throw new NotFoundException(`ListingMedia ${id} không tồn tại`);
    return media;
  }

  async update(id: number, dto: UpdateListingMediaDto) {
    const media = await this.findOne(id);
    this.listingMediaRepository.merge(media, dto);
    return this.listingMediaRepository.save(media);
  }

  async remove(id: number) {
    const media = await this.findOne(id);
    await this.minioClientService.deleteFile(media.url);
    await this.listingMediaRepository.remove(media);
    return { success: true };
  }
}
