import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from '../users/users.module';
import { PointTransactionEntity } from './entities/point-transaction.entity';
import { PointWalletEntity } from './entities/point-wallet.entity';
import { PointTransactionsService } from './point-transactions.service';
import { PointWalletsController } from './point-wallets.controller';
import { PointWalletsService } from './point-wallets.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([PointWalletEntity, PointTransactionEntity]),
    forwardRef(() => UsersModule),
  ],
  providers: [PointWalletsService, PointTransactionsService],
  exports: [PointWalletsService, PointTransactionsService, TypeOrmModule],
  controllers: [PointWalletsController],
})
export class PointWalletsModule {}
