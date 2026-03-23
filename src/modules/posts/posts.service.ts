import { PostStatus } from '@/shared/enums/post-status';
import { StringUtil } from '@/shared/utils/string.util';
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, Not, Raw, Repository } from 'typeorm';
import { MinioClientService } from '../minio-client/minio-client.service';
import { PostCategoryEntity } from '../post-categories/entities/post-category.entity';
import { PaginationService } from '../shared/service/pagination.service';
import { CreatePostDto } from './dto/create-post.dto';
import { FiltersPostPaginateDto } from './dto/filters-post-paginate.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { PostEntity } from './entities/post.entity';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(PostEntity)
    private readonly postRepository: Repository<PostEntity>,
    private readonly paginationService: PaginationService,
    private readonly minioClientService: MinioClientService,
  ) {}

  private async ensureSlugIsUnique(slug: string, id?: number) {
    const count = await this.postRepository.countBy({
      slug,
      ...(id ? { id: Not(id) } : {}),
    });
    return count === 0;
  }

  private async ensureTitleIsUnique(title: string): Promise<boolean> {
    const count = await this.postRepository.count({
      where: { title },
    });

    return count === 0;
  }

  async create(input: CreatePostDto): Promise<PostEntity> {
    const isTitleUnique = await this.ensureTitleIsUnique(input.title);

    if (!isTitleUnique) {
      throw new ConflictException('Tiêu đề đã tồn tại');
    }

    input.slug = input.slug?.trim()
      ? StringUtil.generateSlug(input.slug)
      : StringUtil.generateSlug(input.title);

    const isSlugUnique = await this.ensureSlugIsUnique(input.slug);

    if (!isSlugUnique) {
      throw new ConflictException('Slug đã tồn tại');
    }

    let featuredImage: string | undefined;
    const timestamp = Date.now();
    if (input.featuredImage) {
      const uploadedFile = await this.minioClientService.upload(
        input.featuredImage,
        `${timestamp}_${input.featuredImage.originalname}`,
        `news/featured-images`,
      );
      featuredImage = uploadedFile.fileName;
    }

    const post = this.postRepository.create({
      ...input,
      featuredImage,
      postCategory: { id: input.postCategoryId } as PostCategoryEntity,
    });

    return await this.postRepository.save(post);
  }

  paginate(filters: FiltersPostPaginateDto) {
    const where: FindOptionsWhere<PostEntity> = {
      ...(filters.status ? { status: filters.status } : {}),
      ...(filters.postCategoryId
        ? { postCategory: { id: filters.postCategoryId } }
        : {}),
    };

    if (filters.search) {
      where.title = Raw(
        () =>
          `unaccent(lower(title)) ILIKE unaccent(lower('%${filters.search}%'))`,
      );
    }

    return this.paginationService.paginate(this.postRepository, filters, {
      where,
      order: { createdAt: 'DESC' },
    });
  }

  findAll() {
    return this.postRepository.find({
      order: {
        createdAt: 'DESC',
      },
    });
  }

  async findOne(id: number) {
    const post = await this.postRepository.findOneBy({ id });

    if (!post) {
      throw new NotFoundException('Không tìm thấy bài viết với id ' + id);
    }

    return post;
  }

  async findOneBySlug(slug: string) {
    const post = await this.postRepository.findOneBy({ slug });

    if (!post) {
      throw new NotFoundException('Không tìm thấy bài viết với slug ' + slug);
    }

    return post;
  }

  async findByTags(filters: {
    id?: number;
    tags: string[];
    status?: PostStatus;
  }) {
    if (filters.tags.length === 0) {
      return [];
    }

    const queryBuilder = this.postRepository.createQueryBuilder('post');

    // Add tags condition using array overlap
    queryBuilder.where('post.tags && :tags', { tags: filters.tags });

    // Add id exclusion if provided
    if (filters.id) {
      queryBuilder.andWhere('post.id != :excludeId', { excludeId: filters.id });
    }

    // Add status filter if provided
    if (filters.status) {
      queryBuilder.andWhere('post.status = :status', {
        status: filters.status,
      });
    }

    return queryBuilder.orderBy('post.createdAt', 'DESC').limit(5).getMany();
  }

  async update(id: number, input: UpdatePostDto) {
    input.slug = input.slug?.trim()
      ? StringUtil.generateSlug(input.slug)
      : StringUtil.generateSlug(input.title!);

    const isSlugUnique = await this.ensureSlugIsUnique(input.slug, id);

    if (!isSlugUnique) {
      throw new ConflictException('Slug đã tồn tại');
    }

    const post = await this.findOne(id);
    post.title = input.title!;
    post.slug = input.slug || post.slug;
    post.postCategory = input.postCategoryId
      ? ({ id: input.postCategoryId } as any)
      : null;
    post.excerpt = input.excerpt!;
    post.content = input.content!;
    post.keywords = input.keywords || '';
    post.status = input.status!;
    post.isFeatured = input.isFeatured || false;
    post.tags = input.tags || [];

    if (input.featuredImage) {
      const timestamp = Date.now();
      if (post.featuredImage) {
        await this.minioClientService.deleteFile(post.featuredImage);
      }
      const uploadedFile = await this.minioClientService.upload(
        input.featuredImage,
        `${timestamp}_${input.featuredImage.originalname}`,
        `news/featured-images`,
      );
      post.featuredImage = uploadedFile.fileName;
    }

    const updatedPost = await this.postRepository.save(post);
    return updatedPost;
  }

  async remove(id: number) {
    const post = await this.findOne(id);
    const result = await this.postRepository.delete(id);

    if (post.featuredImage) {
      await this.minioClientService.deleteFile(post.featuredImage);
    }

    if (result.affected === 0) {
      throw new NotFoundException('Không tìm thấy bài viết');
    }

    return true;
  }

  async incrementViewCount(id: number) {
    await this.postRepository.increment({ id }, 'viewCount', 1);
  }
}
