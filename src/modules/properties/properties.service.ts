import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreatePropertyDto } from './dto/create-property.dto';
import { UpdatePropertyDto } from './dto/update-property.dto';
import { PropertyEntity } from './entities/property.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, EntityManager, Repository } from 'typeorm';
import { isValidSlug } from '@/core/utils/slug.util';
import { PropertyTitleUtil } from '@/core/utils/property-title.util';
import { PropertyTypeEntity } from '../property-types/entities/property-type.entity';
import { ProvinceEntity } from '../geography/entities/province.entity';
import { WardEntity } from '../geography/entities/ward.entity';
import { PaginationService } from '../shared/service/pagination.service';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';
import { BaseService } from '../shared/service/base.service';

@Injectable()
export class PropertiesService extends BaseService<PropertyEntity> {
  constructor(
    @InjectRepository(PropertyEntity)
    private readonly propertyRepository: Repository<PropertyEntity>,
    @InjectRepository(PropertyTypeEntity)
    private readonly propertyTypeRepository: Repository<PropertyTypeEntity>,
    private readonly dataSource: DataSource,
    private readonly paginationService: PaginationService,
  ) {
    super(propertyRepository);
  }
  async create(createPropertyDto: CreatePropertyDto): Promise<PropertyEntity> {
    await this.validUniqueIdentifier(createPropertyDto.uniqueIdentifier);
    await this.validSlug(createPropertyDto.slug);

    return this.executeInTransaction(async (manager: EntityManager) => {
      let property = manager.create(PropertyEntity, createPropertyDto);

      if (
        createPropertyDto.propertyType?.id &&
        createPropertyDto.uniqueIdentifier
      ) {
        const propertyTypeName = await this.getPropertyTypeName(
          createPropertyDto.propertyType.id,
        );
        property.title = `${propertyTypeName}-${createPropertyDto.uniqueIdentifier}`;
      }

      return await manager.save(PropertyEntity, property);
    });
  }

  private async validUnique(
    field: keyof PropertyEntity,
    value: any,
    errorMessage: string,
  ): Promise<void> {
    const exists = await this.propertyRepository.findOne({
      where: { [field]: value },
    });

    if (exists) throw new ConflictException(errorMessage);
  }

  private async validUniqueIdentifier(uniqueIdentifier: string): Promise<void> {
    await this.validUnique(
      'uniqueIdentifier',
      uniqueIdentifier,
      'unique identifier đã tồn tại',
    );
  }

  private async validSlug(slug: string): Promise<void> {
    if (!isValidSlug(slug))
      throw new ConflictException(
        'Slug không hợp lệ. Chỉ dùng chữ thường, số và gạch ngang.',
      );
    await this.validUnique('slug', slug, 'slug đã tồn tại');
  }

  private async getPropertyTypeName(id: number): Promise<string> {
    if (!id) return '';
    const propertyType = await this.propertyTypeRepository.findOne({
      where: { id },
    });
    return propertyType?.name ?? '';
  }
  async paginate(paginationQuery: PaginationQueryDto) {
    return this.paginationService.paginate(
      this.propertyRepository,
      paginationQuery,
    );
  }

  async update(
    id: number,
    updatePropertyDto: UpdatePropertyDto,
  ): Promise<PropertyEntity> {
    return this.executeInTransaction(async (manager: EntityManager) => {
      if (updatePropertyDto.uniqueIdentifier !== undefined) {
        await this.validUniqueIdentifier(updatePropertyDto.uniqueIdentifier);
      }

      if (updatePropertyDto.slug !== undefined) {
        await this.validSlug(updatePropertyDto.slug);
      }

      const property = await manager.findOne(PropertyEntity, { where: { id } });

      if (!property) {
        throw new NotFoundException(`Property with id ${id} not found`);
      }
      const merged = manager.merge(PropertyEntity, property, updatePropertyDto);

      if (
        updatePropertyDto.propertyType?.id &&
        updatePropertyDto.uniqueIdentifier
      ) {
        const propertyTypeName = await this.getPropertyTypeName(
          updatePropertyDto.propertyType.id,
        );
        merged.title = `${propertyTypeName}-${updatePropertyDto.uniqueIdentifier}`;
      }

      return await manager.save(PropertyEntity, merged);
    });
  }

  async remove(id: number): Promise<void> {
    const result = await this.propertyRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Property với id ${id} không tồn tại`);
    }
  }

  private async executeInTransaction<T>(
    operation: (manager: any) => Promise<T>,
  ): Promise<T> {
    return this.dataSource.transaction(async (manager) => {
      return operation(manager);
    });
  }
}
