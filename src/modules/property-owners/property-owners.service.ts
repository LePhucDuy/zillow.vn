import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { CreatePropertyOwnerDto } from './dto/request/create-property-owner.dto';
import { UpdatePropertyOwnerDto } from './dto/request/update-property-owner.dto';
import { BaseService } from '../shared/service/base.service';
import { PropertyOwnerEntity } from './entities/property-owner.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, EntityManager, DataSource, IsNull, Not } from 'typeorm';
import { PropertyEntity } from '../properties/entities/property.entity';
import { PropertyOwnerPropertyEntity } from './entities/property-owner-properties.entity';
import dayjs from 'dayjs';

@Injectable()
export class PropertyOwnersService extends BaseService<PropertyOwnerEntity> {
  constructor(
    @InjectRepository(PropertyOwnerEntity)
    private readonly propertyOwnerRepository: Repository<PropertyOwnerEntity>,

    private readonly dataSource: DataSource,
  ) {
    super(propertyOwnerRepository);
  }

  private async validateProperty(propertyId: number, manager: EntityManager) {
    if (propertyId === undefined || propertyId === null) {
      throw new BadRequestException('Không có property Id');
    }

    const id = propertyId;

    const repo = manager.getRepository(PropertyEntity);
    const property = await repo.findOne({ where: { id } });

    if (!property) {
      throw new NotFoundException(`Bất động sản #${id} không tồn tại`);
    }
    return property;
  }

  private async closeCurrentOwner(
    propertyId: number,
    ownershipStartDate: Date,
    manager: EntityManager,
  ): Promise<PropertyOwnerPropertyEntity | null> {
    const currentOwner = await manager.findOne(PropertyOwnerPropertyEntity, {
      where: {
        propertyId,
        ownershipEndDate: IsNull(),
      },
      relations: ['owner'],
    });

    if (currentOwner) {
      if (
        currentOwner.ownershipStartDate &&
        dayjs(ownershipStartDate).isBefore(currentOwner.ownershipStartDate)
      ) {
        throw new ConflictException(
          `Ngày sở hữu của chủ mới phải sau hoặc bằng ${dayjs(
            currentOwner.ownershipStartDate,
          ).format('DD-MM-YYYY')}`,
        );
      }

      currentOwner.ownershipEndDate = dayjs(ownershipStartDate)
        .subtract(1, 'second')
        .toDate();

      await manager.save(PropertyOwnerPropertyEntity, currentOwner);

      return currentOwner;
    }

    return null;
  }

  async create(
    createPropertyOwnerDto: CreatePropertyOwnerDto,
    manager?: EntityManager,
  ): Promise<PropertyOwnerEntity> {
    const { propertyId, ownershipStartDate } = createPropertyOwnerDto;
    const em = manager ?? this.dataSource.manager;

    const property = await this.validateProperty(propertyId, em);

    // Check: nếu có chủ cũ với endDate > ownershipStartDate -> lỗi
    const conflictOwner = await em.findOne(PropertyOwnerPropertyEntity, {
      where: {
        propertyId,
        ownershipEndDate: Not(IsNull()),
      },
      order: { ownershipEndDate: 'DESC' }, // lấy chủ kết thúc gần nhất
    });
    if (
      conflictOwner?.ownershipEndDate &&
      dayjs(ownershipStartDate).isBefore(conflictOwner.ownershipEndDate)
    ) {
      throw new ConflictException(
        `Ngày bắt đầu của chủ mới phải sau hoặc bằng ngày kết thúc của chủ trước (${dayjs(
          conflictOwner.ownershipEndDate,
        ).format('DD-MM-YYYY HH:mm:ss')})`,
      );
    }

    // Đóng chủ sở hữu hiện tại (nếu có)
    await this.closeCurrentOwner(propertyId, ownershipStartDate, em);

    // Tạo mới chủ sở hữu
    const newOwner = em.create(PropertyOwnerEntity, {
      ...createPropertyOwnerDto,
      ownershipStartDate: dayjs(ownershipStartDate).toDate(),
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
    if (!owner) throw new NotFoundException(`Chủ sở hữu #${id} không tìm thấy`);

    const merge = em.merge(PropertyOwnerEntity, owner, updatePropertyOwnerDto);

    return em.save(PropertyOwnerEntity, merge);
  }

  async remove(id: number): Promise<void> {
    const result = await this.propertyOwnerRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Chủ sở hữu với id ${id} không tồn tại`);
    }
  }

  async findOwnerByProperty(propertyId: number) {
    return this.propertyOwnerRepository.find({
      where: { propertyConnections: { propertyId } },
      select: {
        cccd: true,
        fullName: true,
      },
    });
  }
}
