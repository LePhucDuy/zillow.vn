import { CurrentUser } from '@/core/decorator/user.decorator';
import { UserRole } from '@/shared/enums/user.enum';
import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PointTransactionsService } from '../point-wallets/point-transactions.service';
import { PointWalletsService } from '../point-wallets/point-wallets.service';
import { Roles } from '../shared/constant/meta-data';
import { UserEntity } from './entities/user.entity';

@Controller({
  path: 'users/point-wallet',
  version: '1',
})
@ApiTags('User_Point_Wallet')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Roles(UserRole.USER)
export class UserPointWalletController {
  constructor(
    private readonly pointWalletsService: PointWalletsService,
    private readonly pointTransactionsService: PointTransactionsService,
  ) {}

  @Get()
  async getPointWalletForUser(@CurrentUser() user: UserEntity) {
    let wallet = await this.pointWalletsService.findOne(user.id);
    if (!wallet) {
      wallet = await this.pointWalletsService.findOrCreateByUserId(user.id);
    }

    const transactions = await this.pointTransactionsService.findByWalletId(
      wallet.id,
    );

    return {
      ...wallet,
      transactions,
    };
  }
}
