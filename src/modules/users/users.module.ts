import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BrokersModule } from '../brokers/brokers.module';
import { BrokerEntity } from '../brokers/entities/broker.entity';
import { PointWalletsModule } from '../point-wallets/point-wallets.module';
import { ReferralModule } from '../referral/referral.module';
import { UserEntity } from './entities/user.entity';
import { UserPasswordService } from './user-password.service';
import { UserPointWalletController } from './user-point-wallet.controller';
import { UsersAdminController } from './users.admin.controller';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { PropertyOwnersModule } from '../property-owners/property-owners.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserEntity, BrokerEntity]),
    forwardRef(() => BrokersModule),
    forwardRef(() => ReferralModule),
    forwardRef(() => PointWalletsModule),
    forwardRef(() => PropertyOwnersModule),
  ],
  controllers: [
    UsersController,
    UsersAdminController,
    UserPointWalletController,
  ],
  providers: [UsersService, UserPasswordService],
  exports: [UsersService, UserPasswordService, TypeOrmModule],
})
export class UsersModule {}
