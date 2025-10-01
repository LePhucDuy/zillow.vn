import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { CreateListingDocumentDto } from './dto/request/create-listing-document.dto';
import { ListingDocumentFiltersDto } from './dto/request/listing-document-filters.dto';
import { UpdateListingDocumentDto } from './dto/request/update-listing-document.dto';
import { ListingDocumentEntity } from './entities/listing-document.entity';

@Injectable()
export class ListingDocumentsService {
  constructor(
    @InjectRepository(ListingDocumentEntity)
    private readonly listingDocumentRepository: Repository<ListingDocumentEntity>,
  ) {}

  async create(
    createDto: CreateListingDocumentDto,
    manager?: EntityManager,
  ): Promise<ListingDocumentEntity> {
    const document = this.listingDocumentRepository.create(createDto);
    return manager
      ? manager.save(document)
      : this.listingDocumentRepository.save(document);
  }

  async findAll(
    filters?: ListingDocumentFiltersDto,
  ): Promise<ListingDocumentEntity[]> {
    return this.listingDocumentRepository.find({
      // relations: ['listing'],
      order: { createdAt: 'DESC' },
      where: {
        listing: filters?.listingId ? { id: filters.listingId } : undefined,
        fileType: filters?.documentType,
      },
    });
  }

  async findOne(id: number): Promise<ListingDocumentEntity> {
    const document = await this.listingDocumentRepository.findOne({
      where: { id },
      relations: ['listing'],
    });
    if (!document) {
      throw new NotFoundException(
        `ListingDocument với mã ${id} không tìm thấy`,
      );
    }
    return document;
  }

  async findByListingIdOrNull(
    listingId: number,
  ): Promise<ListingDocumentEntity | null> {
    const document = await this.listingDocumentRepository.findOne({
      where: { listingId },
    });
    return document ?? null;
  }

  async update(
    id: number,
    updateDto: UpdateListingDocumentDto,
  ): Promise<ListingDocumentEntity> {
    const document = await this.findOne(id);
    Object.assign(document, updateDto);
    return this.listingDocumentRepository.save(document);
  }

  async updateByListingId(
    listingId: number,
    updateDto: UpdateListingDocumentDto,
    manager?: EntityManager,
  ): Promise<ListingDocumentEntity> {
    const document = await this.listingDocumentRepository.findOne({
      where: { listingId },
      relations: ['listing'],
    });
    if (!document) {
      throw new NotFoundException(
        `Document with listingId ${listingId} not found`,
      );
    }
    Object.assign(document, updateDto);
    return manager
      ? manager.save(document)
      : this.listingDocumentRepository.save(document);
  }

  async remove(id: number): Promise<void> {
    const document = await this.findOne(id);
    await this.listingDocumentRepository.remove(document);
  }
}
