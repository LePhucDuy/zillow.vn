import { Injectable, NotFoundException } from '@nestjs/common';

import { PropertyValidator } from '@/modules/properties/helpers/property.validator';
import { StringUtil } from '@/shared/utils/string.util';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, EntityManager, Repository } from 'typeorm';
import { ProvinceEntity } from '../geography/entities/province.entity';
import { WardEntity } from '../geography/entities/ward.entity';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';
import { BaseService } from '../shared/service/base.service';
import { PaginationService } from '../shared/service/pagination.service';
import { CreatePropertyDto } from './dto/request/create-property.dto';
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

    const property = em.create(PropertyEntity, {
      ...createPropertyDto,
      province,
      ward,
    });

    property.uniqueIdentifier = `${province.code}_${property.uniqueIdentifier}`;
    property.title = `${property.address}, ${ward.name}, ${province.name}`;
    property.slug =
      StringUtil.generateSlug(property.title) + '-' + property.uniqueIdentifier;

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

  async paginate(paginationQuery: PaginationQueryDto) {
    return this.paginationService.paginate(
      this.propertyRepository,
      paginationQuery,
    );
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
