import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBrokerDto } from './dto/request/create-broker.dto';
import { UpdateBrokerDto } from './dto/request/update-broker.dto';
import { UsersService } from '../users/users.service';
import { Repository } from 'typeorm';
import { BrokerEntity } from './entities/broker.entity';
import { BaseService } from '../shared/service/base.service';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';
import { PaginationService } from '../shared/service/pagination.service';
import { InjectRepository } from '@nestjs/typeorm';
import { BrokerType } from '@/shared/enums/broker-type.enum';
import { UserEntity } from '../users/entities/user.entity';
import { Status } from '@/shared/enums/status.enum';
import { BrokerStatus } from '@/shared/enums/broker-status.enum';

@Injectable()
export class BrokersService extends BaseService<BrokerEntity> {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    private readonly userService: UsersService,
    @InjectRepository(BrokerEntity)
    private readonly brokerRepository: Repository<BrokerEntity>,
    private readonly paginationService: PaginationService,
  ) {
    super(brokerRepository);
  }
  async createIndividual(
    user: UserEntity,
    dto: CreateBrokerDto,
  ): Promise<BrokerEntity> {
    dto.companyName = undefined;
    dto.businessLicenseUrl = undefined;
    dto.ekybStatus = undefined;
    dto.brokerType = BrokerType.INDIVIDUAL;
    dto.taxCode = undefined;
    user.brokerStatus = BrokerStatus.PENDING;

    await this.userRepository.save(user);
    return await this.brokerRepository.save({ ...dto, user });
  }

  async createEnterPrise(
    user: UserEntity,
    dto: CreateBrokerDto,
  ): Promise<BrokerEntity> {
    dto.brokerType = BrokerType.ENTERPRISE;
    user.brokerStatus = BrokerStatus.PENDING;

    await this.userRepository.save(user);
    return await this.brokerRepository.save({ ...dto, user });
  }

  async updateIndividualBroker(brokerId: number, dto: UpdateBrokerDto) {
    const broker = await this.brokerRepository.findOne({
      where: { id: brokerId },
    });

    if (!broker) {
      throw new NotFoundException(`Môi giới với id ${brokerId} không tồn tại`);
    }

    const updatedBroker = this.brokerRepository.merge(broker, dto);

    updatedBroker.companyName = null;
    updatedBroker.businessLicenseUrl = null;
    updatedBroker.ekybStatus = null;

    return await this.brokerRepository.save(updatedBroker);
  }

  async updateEnterpriseBroker(brokerId: number, dto: UpdateBrokerDto) {
    const broker = await this.brokerRepository.findOne({
      where: { id: brokerId },
    });

    if (!broker) {
      throw new NotFoundException(`Môi giới với id ${brokerId} không tồn tại`);
    }

    const updatedBroker = this.brokerRepository.merge(broker, dto);

    return await this.brokerRepository.save(updatedBroker);
  }

  async ensureNotRegisterBroker(id: number): Promise<boolean> {
    const user = await this.userService.findOne({ where: { id } });

    if (!user) {
      throw new NotFoundException(`Người dùng với ${id} không tìm thấy`);
    }

    return user.brokerStatus !== BrokerStatus.NOT_REGISTERED;
  }

  async approve(brokerId: number) {
    const broker = await this.brokerRepository.findOne({
      where: { id: brokerId },
      relations: ['user'],
    });
    if (!broker) throw new NotFoundException();

    if (broker.brokerType === BrokerType.ENTERPRISE) {
      broker.ekybStatus = Status.VERIFIED;
    }

    broker.user.brokerStatus = BrokerStatus.APPROVED;
    await this.userRepository.save(broker.user);

    return this.brokerRepository.save(broker);
  }

  async reject(brokerId: number) {
    const broker = await this.brokerRepository.findOne({
      where: { id: brokerId },
      relations: ['user'],
    });
    if (!broker) throw new NotFoundException();

    if (broker.brokerType === BrokerType.ENTERPRISE) {
      broker.ekybStatus = Status.REJECTED;
    }

    broker.user.brokerStatus = BrokerStatus.REJECTED;
    await this.userRepository.save(broker.user);
    return this.brokerRepository.save(broker);
  }

  async paginate(paginationQuery: PaginationQueryDto) {
    return this.paginationService.paginate(
      this.brokerRepository,
      paginationQuery,
    );
  }

  async remove(id: number): Promise<void> {
    const result = await this.brokerRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Môi giới với id ${id} không tồn tại`);
    }
  }
}
