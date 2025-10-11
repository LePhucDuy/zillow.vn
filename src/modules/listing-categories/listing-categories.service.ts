import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { isValidSlug } from 'src/core/utils/slug.util';
import { FindOptionsWhere, Not, Repository } from 'typeorm';
import { CreateListingCategoryDto } from './dto/request/create-listing-category.dto';
import { UpdateListingCategoryDto } from './dto/request/update-listing-category.dto';
import { CountListingsCategoryResponseDto } from './dto/response/count-listings-category-response-dto';
import { ListingCategoryEntity } from './entities/listing-category.entity';

@Injectable()
export class ListingCategoriesService {
  constructor(
    @InjectRepository(ListingCategoryEntity)
    private readonly listingCategoryRepository: Repository<ListingCategoryEntity>,
  ) {}
  async create(createListingCategoryDto: CreateListingCategoryDto) {
    const isSlugExist = await this.isSlugExist(createListingCategoryDto.slug);
    if (isSlugExist)
      throw new BadRequestException(
        `Slug '${createListingCategoryDto.slug}' đã tồn tại`,
      );

    if (!isValidSlug(createListingCategoryDto.slug))
      throw new BadRequestException(
        'Slug không hợp lệ. Chỉ dùng chữ thường, số và gạch ngang.',
      );

    return this.listingCategoryRepository.save(createListingCategoryDto);
  }

  async findAll() {
    return this.listingCategoryRepository.find({
      order: { id: 'ASC' },
    });
  }

  async findOne(id: number) {
    const listingCategory = await this.listingCategoryRepository.findOne({
      where: { id },
    });

    if (!listingCategory) {
      throw new NotFoundException(
        `Listing Category với ID ${id} không tồn tại`,
      );
    }

    return listingCategory;
  }

  async update(id: number, updateListingCategoryDto: UpdateListingCategoryDto) {
    const isSlugExist = await this.isSlugExist(
      updateListingCategoryDto.slug as string,
      id,
    );

    if (isSlugExist)
      throw new BadRequestException(
        `Slug '${updateListingCategoryDto.slug}' đã tồn tại`,
      );

    if (
      updateListingCategoryDto.slug &&
      !isValidSlug(updateListingCategoryDto.slug)
    ) {
      throw new BadRequestException(
        'Slug không hợp lệ. Chỉ dùng chữ thường, số và gạch ngang.',
      );
    }

    await this.listingCategoryRepository.update(id, updateListingCategoryDto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const listingCategory = await this.findOne(id);
    await this.listingCategoryRepository.delete(id);
    return listingCategory;
  }

  private async isSlugExist(
    slug: string,
    excludeId?: number,
  ): Promise<boolean> {
    const where: FindOptionsWhere<ListingCategoryEntity> = {
      slug,
    };
    if (excludeId) {
      where.id = Not(excludeId);
    }
    return await this.listingCategoryRepository.exists({
      where,
    });
  }

  async countListingByCategory(
    userId?: number,
  ): Promise<CountListingsCategoryResponseDto[]> {
    const qb = this.listingCategoryRepository
      .createQueryBuilder('category')
      .leftJoin('category.listings', 'listing')
      .select('category.id', 'category_id')
      .addSelect('category.name', 'category_name')
      .addSelect('category.type', 'category_type')
      .addSelect('COUNT(listing.id)', 'total')
      .groupBy('category.id')
      .addGroupBy('category.name')
      .addGroupBy('category.type')
      .orderBy('category.id', 'ASC');

    if (userId) {
      qb.where('listing.user_id = :userId', { userId });
    }

    const result = await qb.getRawMany();

    return result.map((item) => {
      const category = new ListingCategoryEntity();
      category.id = Number(item.category_id);
      category.name = item.category_name;
      category.type = item.category_type;

      return {
        category,
        total: Number(item.total),
      };
    });
  }
}
