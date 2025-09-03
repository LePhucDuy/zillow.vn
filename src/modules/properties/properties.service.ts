import { Injectable, NotFoundException } from '@nestjs/common';

import { PropertyEntity } from './entities/property.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, EntityManager, Repository } from 'typeorm';
import { PropertyTypeEntity } from '../property-types/entities/property-type.entity';
import { PaginationService } from '../shared/service/pagination.service';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';
import { BaseService } from '../shared/service/base.service';
import { PropertyValidator } from '@/modules/properties/helpers/property.validator';
import { PropertyTitleBuilder } from '@/modules/properties/helpers/property-title.builder';
import { CreatePropertyDto } from './dto/request/create-property.dto';
import { UpdatePropertyDto } from './dto/request/update-property.dto';
import { ProvinceEntity } from '../geography/entities/province.entity';
import { WardEntity } from '../geography/entities/ward.entity';

@Injectable()
export class PropertiesService extends BaseService<PropertyEntity> {
  constructor(
    @InjectRepository(PropertyEntity)
    private readonly propertyRepository: Repository<PropertyEntity>,
    @InjectRepository(PropertyTypeEntity)
    private readonly propertyTypeRepository: Repository<PropertyTypeEntity>,
    private readonly dataSource: DataSource,
    private readonly paginationService: PaginationService,
    private readonly validator: PropertyValidator,
    private readonly titleBuilder: PropertyTitleBuilder,
  ) {
    super(propertyRepository);
  }

  async create(createPropertyDto: CreatePropertyDto): Promise<PropertyEntity> {
    await this.validator.validateCreate(createPropertyDto);

    return this.executeInTransaction(async (manager: EntityManager) => {
      let property = manager.create(PropertyEntity, {
        ...createPropertyDto,
        title: createPropertyDto.address,
      });

      if (createPropertyDto.provinceCode) {
        const province = await manager.findOne(ProvinceEntity, {
          where: { code: createPropertyDto.provinceCode },
        });
        if (!province) {
          throw new NotFoundException('Tỉnh thành không tồn tại');
        }
        property.province = province;
      }

      if (createPropertyDto.wardCode) {
        const ward = await manager.findOne(WardEntity, {
          where: { code: createPropertyDto.wardCode },
        });
        if (!ward) {
          throw new NotFoundException('Phường xã không tồn tại');
        }
        property.ward = ward;
      }

      return manager.save(PropertyEntity, property);
    });
  }

  async update(
    id: number,
    updatePropertyDto: UpdatePropertyDto,
  ): Promise<PropertyEntity> {
    return this.executeInTransaction(async (manager) => {
      await this.validator.validateUpdate(updatePropertyDto);

      let property = await manager.findOne(PropertyEntity, {
        where: { id },
        relations: ['propertyType'],
      });
      if (!property) {
        throw new NotFoundException(`Property with id ${id} not found`);
      }

      property = manager.merge(PropertyEntity, property, updatePropertyDto);

      if (updatePropertyDto.propertyTypeId) {
        property.propertyType = await manager.findOneOrFail(
          PropertyTypeEntity,
          { where: { id: updatePropertyDto.propertyTypeId } },
        );
      }

      if (
        updatePropertyDto.propertyTypeId ||
        updatePropertyDto.uniqueIdentifier
      ) {
        property.title = await this.titleBuilder.buildTitle(
          updatePropertyDto.propertyTypeId ?? property.propertyType.id,
          updatePropertyDto.uniqueIdentifier ?? property.uniqueIdentifier,
        );
      }

      return manager.save(PropertyEntity, property);
    });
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
}
