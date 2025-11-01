import { generateReferralCode } from '@/core/utils/string.util';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from '../users/entities/user.entity';

@Injectable()
export class ReferralService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}

  async generateNewReferralCode(): Promise<string> {
    let newCode = '';
    let isUnique = false;

    do {
      newCode = generateReferralCode();
      const existingUser = await this.userRepository.findOne({
        where: { referralCode: newCode },
      });
      isUnique = !existingUser;
    } while (!isUnique);

    return newCode;
  }

  async validateReferralCode(code: string): Promise<UserEntity | null> {
    const user = await this.userRepository.findOne({
      where: { referralCode: code },
    });
    return user || null;
  }

  async findReferredIds(userId: number): Promise<number[]> {
    const user = await this.userRepository.findOne({
      where: { id: userId },
      select: ['referredByUserId'],
    });

    if (!user || !user.referredByUserId) {
      return [];
    }

    const referredUsers = await this.userRepository.find({
      where: { id: user.referredByUserId },
      select: ['id'],
    });
    return referredUsers.map((user) => user.id);
  }
}
