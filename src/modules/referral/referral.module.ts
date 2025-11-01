import { forwardRef, Module } from '@nestjs/common';
import { PointWalletsModule } from '../point-wallets/point-wallets.module';
import { ServiceFeesModule } from '../service-fees/service-fees.module';
import { UsersModule } from '../users/users.module';
import { UserEkycVerifiedListener } from './listeners/user-ekyc-verified.listener';
import { UserRegisteredListener } from './listeners/user-registered.listener';
import { ReferralService } from './referral.service';

@Module({
  imports: [
    forwardRef(() => UsersModule),
    forwardRef(() => ServiceFeesModule),
    forwardRef(() => PointWalletsModule),
    forwardRef(() => UsersModule),
  ],
  providers: [
    ReferralService,
    UserRegisteredListener,
    UserEkycVerifiedListener,
  ],
  exports: [ReferralService],
})
export class ReferralModule {}
