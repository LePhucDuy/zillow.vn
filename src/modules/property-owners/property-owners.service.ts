import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { CreatePropertyOwnerDto } from './dto/request/create-property-owner.dto';
import { UpdatePropertyOwnerDto } from './dto/request/update-property-owner.dto';
import { BaseService } from '../shared/service/base.service';
import { PropertyOwnerEntity } from './entities/property-owner.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, EntityManager, DataSource, IsNull } from 'typeorm';
import { PropertyEntity } from '../properties/entities/property.entity';
import { PropertyOwnerPropertyEntity } from './entities/property-owner-properties.entity';

@Injectable()
export class PropertyOwnersService extends BaseService<PropertyOwnerEntity> {
  constructor(
    @InjectRepository(PropertyOwnerEntity)
    private readonly propertyOwnerRepository: Repository<PropertyOwnerEntity>,

    private readonly dataSource: DataSource,
  ) {
    super(propertyOwnerRepository);
  }

  private async executeInTransaction<T>(
    operation: (manager: EntityManager) => Promise<T>,
  ): Promise<T> {
    return this.dataSource.transaction(async (manager) => {
      return operation(manager);
    });
  }

  private async validateProperty(propertyId: number, manager: EntityManager) {
    const property = await manager.findOne(PropertyEntity, {
      where: { id: propertyId },
    });
    if (!property) {
      throw new NotFoundException(`Property #${propertyId} không tồn tại`);
    }
    return property;
  }

  private async closeCurrentOwner(
    propertyId: number,
    ownershipStartDate: Date,
    manager: EntityManager,
  ) {
    const currentOwner = await manager.findOne(PropertyOwnerPropertyEntity, {
      where: {
        propertyId,
        ownershipEndDate: IsNull(),
      },
    });

    if (currentOwner) {
      if (
        currentOwner.ownershipStartDate &&
        new Date(currentOwner.ownershipStartDate) > new Date(ownershipStartDate)
      ) {
        throw new ConflictException(
          'ownershipStartDate mới phải sau ownershipStartDate hiện tại',
        );
      }

      currentOwner.ownershipEndDate = new Date(ownershipStartDate);
      await manager.save(PropertyOwnerPropertyEntity, currentOwner);
    }
  }

  async create(
    createPropertyOwnerDto: CreatePropertyOwnerDto,
    manager?: EntityManager,
  ): Promise<PropertyOwnerEntity> {
    const { propertyId, ownershipStartDate } = createPropertyOwnerDto;
    const em = manager ?? this.dataSource.manager;

    const property = await this.validateProperty(propertyId, em);

    await this.closeCurrentOwner(propertyId, ownershipStartDate, em);

    const newOwner = em.create(PropertyOwnerEntity, {
      ...createPropertyOwnerDto,
      property,
    });

    return em.save(PropertyOwnerEntity, newOwner);
  }

  async findAll(): Promise<PropertyOwnerEntity[]> {
    return this.propertyOwnerRepository.find({
      relations: ['property'],
    });
  }

  async findByNationalId(cccd: string): Promise<PropertyOwnerEntity | null> {
    return this.propertyOwnerRepository.findOne({
      where: { cccd },
    });
  }

  async update(
    id: number,
    updatePropertyOwnerDto: UpdatePropertyOwnerDto,
    manager?: EntityManager,
  ): Promise<PropertyOwnerEntity> {
    const em = manager ?? this.dataSource.manager;
    const owner = await em.findOne(PropertyOwnerEntity, {
      where: { id },
    });
    if (!owner)
      throw new NotFoundException(`Property owner #${id} không tìm thấy`);

    const merge = em.merge(PropertyOwnerEntity, owner, updatePropertyOwnerDto);

    return em.save(PropertyOwnerEntity, merge);
  }

  async remove(id: number): Promise<void> {
    const result = await this.propertyOwnerRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Property owner với id ${id} không tồn tại`);
    }
  }
}
