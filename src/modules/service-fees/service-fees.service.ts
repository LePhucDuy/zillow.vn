import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateServiceFeeDto } from './dto/create-service-fee.dto';
import { UpdateServiceFeeDto } from './dto/update-service-fee.dto';
import { ServiceFeeEntity } from './entities/service-fee.entity';

@Injectable()
export class ServiceFeesService {
  constructor(
    @InjectRepository(ServiceFeeEntity)
    private readonly serviceFeesRepository: Repository<ServiceFeeEntity>,
  ) {}

  async ensureServiceCodeUnique(serviceCode: string) {
    const existing = await this.serviceFeesRepository.findOne({
      where: { serviceCode },
    });
    if (existing) {
      throw new Error(`Service code '${serviceCode}' already exists.`);
    }
  }

  async create(createServiceFeeDto: CreateServiceFeeDto) {
    await this.ensureServiceCodeUnique(createServiceFeeDto.serviceCode);
    const serviceFee = this.serviceFeesRepository.create(createServiceFeeDto);
    return this.serviceFeesRepository.save(serviceFee);
  }

  findAll() {
    return this.serviceFeesRepository.find({
      order: { serviceName: 'ASC' },
    });
  }

  findOne(id: number) {
    return this.serviceFeesRepository.findOne({ where: { id } });
  }

  findOneByCode(serviceCode: string) {
    return this.serviceFeesRepository.findOne({ where: { serviceCode } });
  }

  update(id: number, updateServiceFeeDto: UpdateServiceFeeDto) {
    return this.serviceFeesRepository.update(id, updateServiceFeeDto);
  }

  remove(id: number) {
    return this.serviceFeesRepository.delete(id);
  }
}
