import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PropertyUtil } from '@/core/utils/property.util';
import { PropertyValidator } from '@/modules/properties/helpers/property.validator';
import { PropertyStatus } from '@/shared/enums/property-status.enum';
import { InjectRepository } from '@nestjs/typeorm';
import {
  Between,
  DataSource,
  EntityManager,
  FindManyOptions,
  Not,
  Raw,
  Repository,
} from 'typeorm';
import { ProvinceEntity } from '../geography/entities/province.entity';
import { WardEntity } from '../geography/entities/ward.entity';
import { CountListingsDto } from '../listings/dto/request/count-listings.dto';
import { BaseService } from '../shared/service/base.service';
import { PaginationService } from '../shared/service/pagination.service';
import { CreatePropertyDto } from './dto/request/create-property.dto';
import { PropertyPaginateUserDto } from './dto/request/property-paginate.dto';
import { UpdatePropertyDto } from './dto/request/update-property.dto';
import { CountPropertiesResponseDto } from './dto/response/count-properties-response-dto';
import { PropertyEntity } from './entities/property.entity';
import { PaginationResult } from '../shared/interface/pagination-result.interface';
import { buildRangeCondition } from '../listings/helpers/split-string.helper';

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

  async paginate(
    filter: PropertyPaginateUserDto,
  ): Promise<PaginationResult<PropertyEntity>> {
    const findOpts: FindManyOptions<PropertyEntity> = {
      relations: ['province', 'ward', 'ownerConnections', 'favorites'],
      order: { createdAt: 'DESC' },
      where: {},
    };

    this.applyBaseFilters(findOpts, filter);

    if (filter?.keyword) {
      this.applySearchFilters(findOpts, filter.keyword);
    }

    return this.paginationService.paginate(
      this.propertyRepository,
      filter,
      findOpts,
    );
  }

  private applyBaseFilters(
    findOpts: FindManyOptions<PropertyEntity>,
    filter?: PropertyPaginateUserDto,
  ) {
    if (!filter) return;

    findOpts.where = {
      ...(filter.provinceCode && { provinceCode: filter.provinceCode }),
      ...(filter.wardCode && { wardCode: filter.wardCode }),
      ...(filter.status && { status: filter.status }),
      ...(filter.areaRange && { area: buildRangeCondition(filter.areaRange) }),
    };
  }

  private applySearchFilters(
    findOpts: FindManyOptions<PropertyEntity>,
    keyword: string,
  ) {
    const search = keyword.toLowerCase();

    findOpts.where = [
      {
        ...findOpts.where,
        title: Raw(
          (alias) =>
            `unaccent(lower(${alias})) ILIKE unaccent(lower('%${search}%'))`,
        ),
      },
      {
        ...findOpts.where,
        description: Raw(
          (alias) =>
            `unaccent(lower(${alias})) ILIKE unaccent(lower('%${search}%'))`,
        ),
      },
    ];
  }

  async countProperties(
    countListingsDto: CountListingsDto,
  ): Promise<CountPropertiesResponseDto[]> {
    const { year } = countListingsDto;
    const yearNumber = Number(year);

    if (isNaN(yearNumber) || yearNumber < 1900 || yearNumber > 2100) {
      throw new BadRequestException('Năm không hợp lệ.');
    }

    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = currentYear === yearNumber ? now.getMonth() + 1 : 12;

    const result: CountPropertiesResponseDto[] = [];

    for (let month = 0; month < currentMonth; month++) {
      const startOfMonth = new Date(yearNumber, month, 1, 0, 0, 0, 0);
      const endOfMonth = new Date(yearNumber, month + 1, 0, 23, 59, 59, 999);

      const [total, rental, sales] = await Promise.all([
        this.propertyRepository.count({
          where: { createdAt: Between(startOfMonth, endOfMonth) },
        }),
        this.propertyRepository.count({
          where: {
            status: PropertyStatus.RENTED,
            createdAt: Between(startOfMonth, endOfMonth),
          },
        }),
        this.propertyRepository.count({
          where: {
            status: Not(PropertyStatus.SOLD),
            createdAt: Between(startOfMonth, endOfMonth),
          },
        }),
      ]);

      result.push({
        month: month + 1,
        rental,
        sales,
        total,
      });
    }

    return result;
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
