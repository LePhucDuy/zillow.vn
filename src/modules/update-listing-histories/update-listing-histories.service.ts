import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UpdateListingHistoryEntity } from './entities/update-listing-history.entity';
import { CreateUpdateListingHistoryDto } from './dto/request/create-update-listing-history.dto';
import { UpdateUpdateListingHistoryDto } from './dto/request/update-update-listing-history.dto';

@Injectable()
export class UpdateListingHistoriesService {
  constructor(
    @InjectRepository(UpdateListingHistoryEntity)
    private readonly updateListingHistoryRepository: Repository<UpdateListingHistoryEntity>,
  ) {}

  async create(
    createDto: CreateUpdateListingHistoryDto,
  ): Promise<UpdateListingHistoryEntity> {
    const history = this.updateListingHistoryRepository.create(createDto);
    return this.updateListingHistoryRepository.save(history);
  }

  async findAll(): Promise<UpdateListingHistoryEntity[]> {
    return this.updateListingHistoryRepository.find({
      relations: ['listing', 'updatedBy'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<UpdateListingHistoryEntity> {
    const history = await this.updateListingHistoryRepository.findOne({
      where: { id },
      relations: ['listing', 'updatedBy'],
    });

    if (!history) {
      throw new NotFoundException(`Lịch sử cập tin với #${id} không tìm thấy`);
    }

    return history;
  }

  async update(
    id: number,
    updateDto: UpdateUpdateListingHistoryDto,
  ): Promise<UpdateListingHistoryEntity> {
    const history = await this.findOne(id);
    const updated = Object.assign(history, updateDto);
    return this.updateListingHistoryRepository.save(updated);
  }

  async remove(id: number): Promise<void> {
    const result = await this.updateListingHistoryRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Lịch sử cập tin với #${id} không tìm thấy`);
    }
  }
}
