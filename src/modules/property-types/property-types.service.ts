import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreatePropertyTypeDto } from './dto/request/create-property-type.dto';
import { UpdatePropertyTypeDto } from './dto/request/update-property-type.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { PropertyTypeEntity } from './entities/property-type.entity';
import { FindOptionsWhere, Not, Repository } from 'typeorm';
import { isValidSlug } from 'src/core/utils/slug.util';

@Injectable()
export class PropertyTypeService {
  constructor(
    @InjectRepository(PropertyTypeEntity)
    private readonly propertyTypeRepository: Repository<PropertyTypeEntity>,
  ) {}
  async create(createPropertyTypeDto: CreatePropertyTypeDto) {
    const isSlugExist = await this.isSlugExist(createPropertyTypeDto.slug);
    if (isSlugExist)
      throw new BadRequestException(
        `Slug '${createPropertyTypeDto.slug}' đã tồn tại`,
      );

    if (!isValidSlug(createPropertyTypeDto.slug))
      throw new BadRequestException(
        'Slug không hợp lệ. Chỉ dùng chữ thường, số và gạch ngang.',
      );

    return this.propertyTypeRepository.save(createPropertyTypeDto);
  }

  async findAll() {
    return this.propertyTypeRepository.find({
      order: { id: 'ASC' },
    });
  }

  async findOne(id: number) {
    const propertyType = await this.propertyTypeRepository.findOne({
      where: { id },
    });

    if (!propertyType) {
      throw new NotFoundException(`Property Type với ID ${id} không tồn tại`);
    }

    return propertyType;
  }

  async update(id: number, updatePropertyTypeDto: UpdatePropertyTypeDto) {
    const isSlugExist = await this.isSlugExist(
      updatePropertyTypeDto.slug as string,
      id,
    );

    if (isSlugExist)
      throw new BadRequestException(
        `Slug '${updatePropertyTypeDto.slug}' đã tồn tại`,
      );

    const propertyType = await this.findOne(id);

    if (
      updatePropertyTypeDto.slug &&
      !isValidSlug(updatePropertyTypeDto.slug)
    ) {
      throw new BadRequestException(
        'Slug không hợp lệ. Chỉ dùng chữ thường, số và gạch ngang.',
      );
    }

    await this.propertyTypeRepository.update(id, updatePropertyTypeDto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const propertyType = await this.findOne(id);
    await this.propertyTypeRepository.delete(id);
    return propertyType;
  }

  private async isSlugExist(
    slug: string,
    excludeId?: number,
  ): Promise<boolean> {
    const where: FindOptionsWhere<PropertyTypeEntity> = {
      slug,
    };
    if (excludeId) {
      where.id = Not(excludeId);
    }
    return await this.propertyTypeRepository.exists({
      where,
    });
  }
}
