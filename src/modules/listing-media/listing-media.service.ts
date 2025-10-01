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
    }>,
    entityManager?: EntityManager,
  ) {
    const medias: CreateListingMediaDto[] = uploadedFiles.map((file) => ({
      listingId: listing.id,
      url: file.url,
      originalName: file.originalName,
      mimeType: file.mimeType,
      size: file.size,
      type: file.type,
    }));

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
