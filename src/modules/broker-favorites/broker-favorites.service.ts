import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, MoreThanOrEqual, Raw, Repository } from 'typeorm';
import { BrokersService } from '../brokers/brokers.service';
import { FiltersBrokerPaginateDto } from '../brokers/dto/request/filter-broker.dto';
import { BrokerEntity } from '../brokers/entities/broker.entity';
import { PaginationService } from '../shared/service/pagination.service';
import { UserEntity } from '../users/entities/user.entity';
import { CreateBrokerFavoriteDto } from './dto/request/create-broker-favorite.dto';
import { BrokerFavoriteEntity } from './entities/broker-favorite.entity';

@Injectable()
export class BrokerFavoritesService {
  constructor(
    @InjectRepository(BrokerFavoriteEntity)
    private readonly brokerFavoriteRepo: Repository<BrokerFavoriteEntity>,
    private readonly paginationService: PaginationService,

    private readonly brokerService: BrokersService,
  ) {}

  async addToFavorites(
    user: UserEntity,
    dto: CreateBrokerFavoriteDto,
  ): Promise<BrokerFavoriteEntity> {
    const broker = await this.brokerService.findOne({
      where: { id: dto.brokerId },
    });
    if (!broker) throw new NotFoundException('Không tìm thấy mô giới');

    const exists = await this.brokerFavoriteRepo.findOne({
      where: { user: { id: user.id }, broker: { id: dto.brokerId } },
    });
    if (exists) throw new ConflictException('Đã có trong mục yêu thích');

    const fav = this.brokerFavoriteRepo.create({ user, broker });

    return this.brokerFavoriteRepo.save(fav);
  }

  async removeFromFavorites(user: UserEntity, brokerId: number): Promise<void> {
    const fav = await this.brokerFavoriteRepo.findOne({
      where: { user: { id: user.id }, broker: { id: brokerId } },
    });
    if (!fav) throw new NotFoundException('Không tìm thấy mục yêu thích');
    await this.brokerFavoriteRepo.remove(fav);
  }

  async listFavorites(userId: number, filter: FiltersBrokerPaginateDto) {
    const { keyword, provinceCode, rating, page, perPage } = filter;

    const brokerWhere: FindOptionsWhere<BrokerEntity> = {
      ...(provinceCode ? { user: { provinceCode } } : {}),
      ...(rating ? { rating: MoreThanOrEqual(rating) } : {}),
    };

    if (keyword) {
      brokerWhere.user = {
        ...(brokerWhere.user as object),
        fullName: Raw(
          (alias) =>
            `unaccent(lower(${alias})) ILIKE unaccent(lower('%${keyword}%'))`,
        ),
      };
    }

    const where: FindOptionsWhere<BrokerFavoriteEntity> = {
      user: { id: userId },
      broker: brokerWhere,
    };

    return this.paginationService.paginate(
      this.brokerFavoriteRepo,
      { page, perPage },
      {
        where,
        relations: ['user'],
        order: { id: 'DESC' },
      },
    );
  }
}
