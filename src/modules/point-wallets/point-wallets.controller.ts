import { UserRole } from '@/shared/enums/user.enum';
import { Controller, Post, UseGuards } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Roles } from '../shared/constant/meta-data';
import { UserEntity } from '../users/entities/user.entity';
import { PointWalletsService } from './point-wallets.service';

@Controller('point-wallets')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
@ApiTags('[Admin] Point Wallets')
@Roles(UserRole.ADMIN)
export class PointWalletsController {
  constructor(
    private readonly eventEmitter: EventEmitter2,
    private readonly pointWalletsService: PointWalletsService,
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}

  @Post('generate-wallets')
  async generateWallets() {
    const usersWithoutWallet = await this.userRepository
      .createQueryBuilder('user')
      .leftJoin('user.pointWallet', 'pointWallet')
      .where('pointWallet.id IS NULL')
      .select(['user.id'])
      .getMany();

    if (usersWithoutWallet.length === 0) {
      return { message: 'All users already have point wallets.' };
    }

    for (const user of usersWithoutWallet) {
      this.eventEmitter.emit('point-wallet.created', { userId: user.id });
    }

    return {
      message: `Point wallets generation initiated for ${usersWithoutWallet.length} users.`,
    };
  }
}
