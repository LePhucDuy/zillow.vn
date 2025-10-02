import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ListingsService } from '../listings/listings.service';
import { PropertiesService } from '../properties/properties.service';
import { UserEntity } from '../users/entities/user.entity';
import { CreateFavoriteDto } from './dto/request/create-favorite.dto';
import { FavoriteEntity } from './entities/favorite.entity';

@Injectable()
export class FavoritesService {
  constructor(
    @InjectRepository(FavoriteEntity)
    private readonly favoriteRepo: Repository<FavoriteEntity>,

    private readonly propertyService: PropertiesService,

    private readonly listingService: ListingsService,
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

  async listFavorites(user: UserEntity): Promise<any[]> {
    const favoriteProperties = await this.favoriteRepo.find({
      where: { user: { id: user.id } },
      relations: ['property'],
      order: { createdAt: 'DESC' },
    });

    const combinedData = await Promise.all(
      favoriteProperties.map(async (fav) => {
        const slug = fav.property.slug;
        let featuredOrLatestListing;
        try {
          const allListingsForProperty =
            await this.listingService.findListingsBySlug(slug);
          allListingsForProperty.sort((a, b) => {
            if (a.isFeatured && !b.isFeatured) return -1;
            if (!a.isFeatured && b.isFeatured) return 1;
            return b.createdAt.getTime() - a.createdAt.getTime();
          });
          featuredOrLatestListing = allListingsForProperty[0];
        } catch (e) {
          if (e instanceof NotFoundException) {
            featuredOrLatestListing = null;
          }
        }

        return {
          ...fav,
          property: {
            ...fav.property,
            listing: featuredOrLatestListing ? featuredOrLatestListing : null,
          },
        };
      }),
    );
    return combinedData;
  }
}
