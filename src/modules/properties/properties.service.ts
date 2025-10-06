import { Injectable, NotFoundException } from '@nestjs/common';

import { PropertyUtil } from '@/core/utils/property.util';
import { PropertyValidator } from '@/modules/properties/helpers/property.validator';
import { InjectRepository } from '@nestjs/typeorm';
import {
  DataSource,
  EntityManager,
  FindManyOptions,
  Raw,
  Repository,
} from 'typeorm';
import { ProvinceEntity } from '../geography/entities/province.entity';
import { WardEntity } from '../geography/entities/ward.entity';
import { BaseService } from '../shared/service/base.service';
import { PaginationService } from '../shared/service/pagination.service';
import { CreatePropertyDto } from './dto/request/create-property.dto';
import { PropertyPaginateUserDto } from './dto/request/property-paginate.dto';
import { UpdatePropertyDto } from './dto/request/update-property.dto';
import { PropertyEntity } from './entities/property.entity';

@Injectable()
export class PropertiesService extends BaseService<PropertyEntity> {
  constructor(
    @InjectRepository(PropertyEntity)
    private readonly propertyRepository: Repository<PropertyEntity>,
    private readonly dataSource: DataSource,
    private readonly paginationService: PaginationService,
    private readonly validator: PropertyValidator,
  ) {
    super(propertyRepository);
  }

  async create(
    createPropertyDto: CreatePropertyDto,
    manager?: EntityManager,
  ): Promise<PropertyEntity> {
    await this.validator.validateCreate(createPropertyDto);

    const em = manager ?? this.dataSource.manager;

    const province = await em.findOne(ProvinceEntity, {
      where: { code: createPropertyDto.provinceCode },
    });
    const ward = await em.findOne(WardEntity, {
      where: { code: createPropertyDto.wardCode },
    });

    if (!province || !ward) {
      throw new Error('Province or ward not found');
    }

    const propertyData = PropertyUtil.buildPropertyData(
      createPropertyDto,
      province,
      ward,
    );

    const property = em.create(PropertyEntity, propertyData);

    return em.save(PropertyEntity, property);
  }

  async update(
    id: number,
    updatePropertyDto: UpdatePropertyDto,
    manager?: EntityManager,
  ): Promise<PropertyEntity> {
    await this.validator.validateUpdate(updatePropertyDto, id);
    const em = manager ?? this.dataSource.manager;

    let property = await em.findOne(PropertyEntity, {
      where: { id },
    });
    if (!property) {
      throw new NotFoundException(`Property with id ${id} not found`);
    }

    property = em.merge(PropertyEntity, property, updatePropertyDto);

    property.title = property.address;
    return em.save(PropertyEntity, property);
  }

  async paginate(filter: PropertyPaginateUserDto) {
    const { keyword, provinceCode, wardCode, status } = filter;
    const where: FindManyOptions<PropertyEntity>['where'] = [];

    if (keyword) {
      const cleanSearch = keyword.trim();
      where.push({
        title: Raw(
          (alias) =>
            `unaccent(lower(${alias})) ILIKE unaccent(lower('%${cleanSearch}%'))`,
        ),
      });
    }
    if (provinceCode) {
      where.push({ provinceCode });
    }
    if (wardCode) {
      where.push({ wardCode });
    }
    if (status) {
      where.push({ status });
    }

    return this.paginationService.paginate(this.propertyRepository, filter, {
      where: where.length > 0 ? where : undefined,
      order: { createdAt: 'DESC' },
    });
  }

  async remove(id: number): Promise<void> {
    const result = await this.propertyRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Property với id ${id} không tồn tại`);
    }
  }

  private async executeInTransaction<T>(
    operation: (manager: EntityManager) => Promise<T>,
  ): Promise<T> {
    return this.dataSource.transaction(operation);
  }

  async save(property: PropertyEntity) {
    await this.propertyRepository.save(property);
  }
}
