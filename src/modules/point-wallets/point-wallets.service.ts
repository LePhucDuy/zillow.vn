import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { PointWalletEntity } from './entities/point-wallet.entity';

@Injectable()
export class PointWalletsService {
  private readonly logger = new Logger(PointWalletsService.name);

  constructor(
    @InjectRepository(PointWalletEntity)
    private readonly pointWalletsRepository: Repository<PointWalletEntity>,
  ) {}

  async findOne(walletId: number) {
    const wallet = await this.pointWalletsRepository.findOne({
      where: { id: walletId },
    });
    return wallet;
  }

  async findOrCreateByUserId(userId: number, manager?: EntityManager) {
    const repo = manager
      ? manager.getRepository(PointWalletEntity)
      : this.pointWalletsRepository;
    let wallet = await repo.findOne({
      where: { userId },
    });
    if (!wallet) {
      wallet = repo.create({ userId, points: 0 });
      await repo.save(wallet);
    }
    this.logger.log(`Point wallet for user ID ${userId} retrieved or created.`);
    return wallet;
  }

  async addPoints(
    walletId: number,
    pointsToAdd: number,
    manager?: EntityManager,
  ) {
    const repo = manager
      ? manager.getRepository(PointWalletEntity)
      : this.pointWalletsRepository;
    const wallet = await repo.findOne({
      where: { id: walletId },
    });
    if (!wallet) {
      throw new Error('Point wallet not found.');
    }
    wallet.points += pointsToAdd;
    return repo.save(wallet);
  }

  async deductPoints(
    walletId: number,
    pointsToDeduct: number,
    manager?: EntityManager,
  ) {
    const repo = manager
      ? manager.getRepository(PointWalletEntity)
      : this.pointWalletsRepository;
    const wallet = await repo.findOne({
      where: { id: walletId },
    });
    if (!wallet) {
      throw new Error('Point wallet not found.');
    }
    if (wallet.points < pointsToDeduct) {
      throw new Error('Insufficient points in wallet.');
    }
    wallet.points -= pointsToDeduct;
    return repo.save(wallet);
  }
}
