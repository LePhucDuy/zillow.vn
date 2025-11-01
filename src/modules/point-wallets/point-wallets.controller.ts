import { Controller, Post } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { ApiTags } from '@nestjs/swagger';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from '../users/entities/user.entity';

@Controller('point-wallets')
@ApiTags('[Admin] Point Wallets')
export class PointWalletsController {
  constructor(
    private readonly eventEmitter: EventEmitter2,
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
