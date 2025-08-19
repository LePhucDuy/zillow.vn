import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BrokerEntity } from '@/modules/brokers/entities/broker.entity';
import { PaginationQueryDto } from '@/modules/shared/dto/pagination-query.dto';
import { BrokerCertificate } from './entities/broker_certificate.entity';
import { CreateBrokerCertificateDto } from './dto/request/create-broker_certificate.dto';
import { UpdateBrokerCertificateDto } from './dto/request/update-broker_certificate.dto';
import { PaginationService } from '../shared/service/pagination.service';

@Injectable()
export class BrokerCertificatesService {
  constructor(
    @InjectRepository(BrokerCertificate)
    private readonly brokerCertificateRepository: Repository<BrokerCertificate>,
    @InjectRepository(BrokerEntity)
    private readonly brokerRepository: Repository<BrokerEntity>,
    private readonly paginationService: PaginationService,
  ) {}

  private async ensureBrokerExist(id: number): Promise<BrokerEntity> {
    const broker = await this.brokerRepository.findOne({ where: { id } });
    if (!broker) throw new NotFoundException(`Broker ${id} không tồn tại`);
    return broker;
  }

  async create(brokerId: number, dto: CreateBrokerCertificateDto) {
    const broker = await this.ensureBrokerExist(brokerId);
    const cert = this.brokerCertificateRepository.create({ ...dto, broker });
    return this.brokerCertificateRepository.save(cert);
  }

  async paginate(paginationQuery: PaginationQueryDto) {
    return this.paginationService.paginate(
      this.brokerCertificateRepository,
      paginationQuery,
    );
  }

  async findOne(id: number) {
    const cert = await this.brokerCertificateRepository.findOne({
      where: { id },
    });
    if (!cert) throw new NotFoundException(`Chứng chỉ ${id} không tồn tại`);
    return cert;
  }

  async update(id: number, dto: UpdateBrokerCertificateDto) {
    const cert = await this.findOne(id);
    this.brokerCertificateRepository.merge(cert, dto);
    return this.brokerCertificateRepository.save(cert);
  }

  async remove(id: number) {
    const cert = await this.findOne(id);
    await this.brokerCertificateRepository.remove(cert);
    return { success: true };
  }
}
