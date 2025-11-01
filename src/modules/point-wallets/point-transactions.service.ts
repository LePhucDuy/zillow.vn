import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { CreatePointTransactionDto } from './dto/create-point-transaction.dto';
import { PointTransactionEntity } from './entities/point-transaction.entity';

@Injectable()
export class PointTransactionsService {
  constructor(
    @InjectRepository(PointTransactionEntity)
    private readonly pointTransactionRepository: Repository<PointTransactionEntity>,
  ) {}

  async create(
    dto: CreatePointTransactionDto,
    manager?: EntityManager,
  ): Promise<PointTransactionEntity> {
    const repo = manager
      ? manager.getRepository(PointTransactionEntity)
      : this.pointTransactionRepository;
    const pointTransaction = repo.create(dto);
    return repo.save(pointTransaction);
  }

  async findByWalletId(pointWalletId: number) {
    return this.pointTransactionRepository.find({
      where: { pointWalletId: pointWalletId },
      order: { createdAt: 'DESC' },
      relations: ['serviceFee'],
    });
  }
}
