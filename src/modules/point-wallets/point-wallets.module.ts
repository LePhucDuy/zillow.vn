import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PointTransactionEntity } from './entities/point-transaction.entity';
import { PointWalletEntity } from './entities/point-wallet.entity';
import { PointTransactionsService } from './point-transactions.service';
import { PointWalletsService } from './point-wallets.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([PointWalletEntity, PointTransactionEntity]),
  ],
  providers: [PointWalletsService, PointTransactionsService],
  exports: [PointWalletsService, PointTransactionsService, TypeOrmModule],
})
export class PointWalletsModule {}
