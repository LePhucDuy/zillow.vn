import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FavoriteEntity } from './entities/favorite.entity';
import { UserEntity } from '../users/entities/user.entity';
import { CreateFavoriteDto } from './dto/request/create-favorite.dto';
import { PropertiesService } from '../properties/properties.service';

@Injectable()
export class FavoritesService {
  constructor(
    @InjectRepository(FavoriteEntity)
    private readonly favoriteRepo: Repository<FavoriteEntity>,

    private readonly propertyService: PropertiesService,
  ) {}

  async addToFavorites(
    user: UserEntity,
    dto: CreateFavoriteDto,
  ): Promise<FavoriteEntity> {
    const property = await this.propertyService.findOne({
      where: { id: dto.propertyId },
    });
    if (!property) throw new NotFoundException('Không tìm thấy bất động sản');

    const exists = await this.favoriteRepo.findOne({
      where: { user: { id: user.id }, property: { id: dto.propertyId } },
    });
    if (exists) throw new ConflictException('Đã có trong mục yêu thích');

    const fav = this.favoriteRepo.create({ user, property });
    return this.favoriteRepo.save(fav);
  }

  async removeFromFavorites(
    user: UserEntity,
    propertyId: number,
  ): Promise<void> {
    const fav = await this.favoriteRepo.findOne({
      where: { user: { id: user.id }, property: { id: propertyId } },
    });
    if (!fav) throw new NotFoundException('Không tìm thấy mục yêu thích');
    await this.favoriteRepo.remove(fav);
  }

  async listFavorites(user: UserEntity): Promise<FavoriteEntity[]> {
    return this.favoriteRepo.find({
      where: { user: { id: user.id } },
      relations: ['property'],
      order: { createdAt: 'DESC' },
    });
  }
}
