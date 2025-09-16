import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ListingSnapshotEntity } from './entities/listing-snapshot.entity';
import { CreateListingSnapshotDto } from './dto/request/create-listing-snapshot.dto';
import { BaseService } from '../shared/service/base.service';

@Injectable()
export class ListingSnapshotsService extends BaseService<ListingSnapshotEntity> {
  constructor(
    @InjectRepository(ListingSnapshotEntity)
    private readonly listingSnapshotRepository: Repository<ListingSnapshotEntity>,
  ) {
    super(listingSnapshotRepository);
  }

  async create(
    createDto: CreateListingSnapshotDto,
  ): Promise<ListingSnapshotEntity> {
    const snapshot = this.listingSnapshotRepository.create(createDto);
    return this.listingSnapshotRepository.save(snapshot);
  }

  async findAll(): Promise<ListingSnapshotEntity[]> {
    return this.listingSnapshotRepository.find({
      relations: ['listing', 'createdBy'],
      order: { createdAt: 'DESC' },
    });
  }

  async findById(id: number): Promise<ListingSnapshotEntity> {
    const snapshot = await this.findOne({
      where: { id },
      relations: ['listing', 'createdBy'],
    });

    if (!snapshot) {
      throw new NotFoundException(`Lịch sử cập tin với #${id} không tìm thấy`);
    }

    return snapshot;
  }

  async remove(id: number): Promise<void> {
    const result = await this.listingSnapshotRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Lịch sử cập tin với #${id} không tìm thấy`);
    }
  }
}
