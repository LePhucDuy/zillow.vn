import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { ListingDocumentEntity } from './entities/listing-document.entity';
import { CreateListingDocumentDto } from './dto/request/create-listing-document.dto';
import { UpdateListingDocumentDto } from './dto/request/update-listing-document.dto';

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

  async findAll(): Promise<ListingDocumentEntity[]> {
    return this.listingDocumentRepository.find({
      relations: ['listing'],
      order: { createdAt: 'DESC' },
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

  async update(
    id: number,
    updateDto: UpdateListingDocumentDto,
  ): Promise<ListingDocumentEntity> {
    const document = await this.findOne(id);
    Object.assign(document, updateDto);
    return this.listingDocumentRepository.save(document);
  }

  async remove(id: number): Promise<void> {
    const document = await this.findOne(id);
    await this.listingDocumentRepository.remove(document);
  }
}
