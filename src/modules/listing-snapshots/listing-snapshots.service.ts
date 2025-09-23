import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { ListingSnapshotEntity } from './entities/listing-snapshot.entity';
import { BaseService } from '../shared/service/base.service';
import { ListingStatus } from '@/shared/enums/listing-status.enum';
import { da } from 'date-fns/locale';

@Injectable()
export class ListingSnapshotsService extends BaseService<ListingSnapshotEntity> {
  constructor(
    @InjectRepository(ListingSnapshotEntity)
    private readonly listingSnapshotRepository: Repository<ListingSnapshotEntity>,
  ) {
    super(listingSnapshotRepository);
  }

  async create(
    data: {
      listingId: number;
      createdById: number;
      rawData: any;
      status?: string;
    },
    manager?: EntityManager,
  ) {
    const repo = manager
      ? manager.getRepository(ListingSnapshotEntity)
      : this.listingSnapshotRepository;

    const snapshot = repo.create({
      listingId: data.listingId,
      createdById: data.createdById,
      rawData: data.rawData ?? {},
      status: data.status,
    });

    return await repo.save(snapshot);
  }

  async updateLatestStatusSnapshot(
    listingId: number,
    status: ListingStatus,
    rejectedReason?: string,
  ) {
    const latestSnapshot = await this.findLatestSnapshots(listingId);
    if (!latestSnapshot) throw new NotFoundException();

    return this.listingSnapshotRepository.update(
      { id: latestSnapshot.id },
      {
        status,
        rejectedReason,
      },
    );
  }

  async findAll(): Promise<ListingSnapshotEntity[]> {
    return this.listingSnapshotRepository.find({
      relations: ['listing', 'createdBy'],
      order: { createdAt: 'DESC' },
    });
  }

  async findLatestSnapshots(listingId: number) {
    const snapshot = await this.listingSnapshotRepository.findOne({
      where: { listingId: listingId },
      order: { createdAt: 'DESC' },
    });

    return snapshot;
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
