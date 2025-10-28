import { PointTransactionsService } from '@/modules/point-wallets/point-transactions.service';
import { PointWalletsService } from '@/modules/point-wallets/point-wallets.service';
import { ServiceFeesService } from '@/modules/service-fees/service-fees.service';
import { UserEkycVerifiedEvent } from '@/modules/users/events/user-ekyc-verified.event';
import { UsersService } from '@/modules/users/users.service';
import { PointTransactionTypeEnum } from '@/shared/enums/point-trasaction-typ.enum';
import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { DataSource } from 'typeorm';

@Injectable()
export class UserEkycVerifiedListener {
  serviceCode = 'EKYC_BONUS';
  private readonly logger = new Logger(UserEkycVerifiedListener.name);

  constructor(
    private readonly dataSource: DataSource,
    private readonly serviceFeesService: ServiceFeesService,
    private readonly pointWalletsService: PointWalletsService,
    private readonly pointTransactionsService: PointTransactionsService,
    private readonly usersService: UsersService,
  ) {}

  @OnEvent(UserEkycVerifiedEvent.eventName)
  async handleUserEkycVerifiedEvent(event: UserEkycVerifiedEvent) {
    const { userId } = event;
    const serviceFee = await this.serviceFeesService.findOneByCode(
      this.serviceCode,
    );

    if (serviceFee) {
      this.logger.log(`Processing ${this.serviceCode} for user ID: ${userId}`);
      const points = serviceFee.feePoints;
      const referralPoints = serviceFee.referralPoints;

      await this.dataSource.transaction(async (manager) => {
        // 1. Add points to the newly registered user
        const userPointWallet =
          await this.pointWalletsService.findOrCreateByUserId(userId, manager);
        await this.pointTransactionsService.create(
          {
            serviceFeeId: serviceFee.id,
            pointWalletId: userPointWallet.id,
            pointsChanged: points,
            type: PointTransactionTypeEnum.SERVICE_USAGE,
          },
          manager,
        );
        await this.pointWalletsService.addPoints(
          userPointWallet.id,
          points,
          manager,
        );
        this.logger.log(`${this.serviceCode} processed for user ID: ${userId}`);

        const user = await this.usersService.findOneById(userId);

        // 2. Add referral points to the referrer, if any
        if (user.referredByUserId) {
          const referredByUserId = user.referredByUserId;

          const referrerPointWallet =
            await this.pointWalletsService.findOrCreateByUserId(
              referredByUserId,
              manager,
            );
          await this.pointTransactionsService.create(
            {
              serviceFeeId: serviceFee.id,
              sourceUserId: userId,
              pointWalletId: referrerPointWallet.id,
              pointsChanged: referralPoints,
              type: PointTransactionTypeEnum.REF_BONUS,
            },
            manager,
          );

          await this.pointWalletsService.addPoints(
            referrerPointWallet.id,
            referralPoints,
            manager,
          );
          this.logger.log(
            `Referral bonus of ${referralPoints} points awarded to user ID: ${referredByUserId} for referring user ID: ${userId}`,
          );
        }
      });
    } else {
      this.logger.warn(`No service fee code ${this.serviceCode} found.`);
    }
  }
}
