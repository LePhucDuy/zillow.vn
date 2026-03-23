import { StringUtil } from '@/shared/utils/string.util';
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import { CreatePostCategoryDto } from './dto/create-post-category.dto';
import { UpdatePostCategoryDto } from './dto/update-post-category.dto';
import { PostCategoryEntity } from './entities/post-category.entity';

@Injectable()
export class PostCategoriesService {
  constructor(
    @InjectRepository(PostCategoryEntity)
    private readonly postCategoryRepository: Repository<PostCategoryEntity>,
  ) {}

  private async ensureSlugIsUnique(slug: string, id?: number) {
    const count = await this.postCategoryRepository.countBy({
      slug,
      ...(id ? { id: Not(id) } : {}),
    });
    return count === 0;
  }

  async create(input: CreatePostCategoryDto) {
    if (!input.slug) {
      input.slug = StringUtil.generateSlug(input.name);
    }

    if (input.slug) {
      input.slug = StringUtil.generateSlug(input.slug);

      const isSlugUnique = await this.ensureSlugIsUnique(input.slug);

      if (!isSlugUnique) {
        throw new ConflictException(`Slug: ${input.slug} đã tồn tại`);
      }
    }

    const newCategory = this.postCategoryRepository.create(input);
    return this.postCategoryRepository.save(newCategory);
  }

  findAll() {
    return this.postCategoryRepository.find({
      order: {
        name: 'ASC',
      },
    });
  }

  async findOne(id: number) {
    const category = await this.postCategoryRepository.findOneBy({ id });

    if (!category) {
      throw new NotFoundException();
    }

    return category;
  }

  async findOneBySlug(slug: string) {
    const category = await this.postCategoryRepository.findOneBy({ slug });

    if (!category) {
      throw new NotFoundException();
    }

    return category;
  }

  async update(id: number, input: UpdatePostCategoryDto) {
    if (!input.slug) {
      input.slug = StringUtil.generateSlug(input.name);
    }

    const isSlugUnique = await this.ensureSlugIsUnique(input.slug, id);

    if (!isSlugUnique) {
      throw new ConflictException(`Slug: ${input.slug} đã tồn tại`);
    }

    const category = await this.findOne(id);
    category.name = input.name;
    category.slug = input.slug;

    return this.postCategoryRepository.save(category);
  }

  async remove(id: number): Promise<boolean> {
    const result = await this.postCategoryRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException('Không tìm thấy danh mục');
    }

    return true;
  }
}
