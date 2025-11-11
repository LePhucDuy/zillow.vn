import { BrokerEntity } from '@/modules/brokers/entities/broker.entity';
import { PaginationQueryDto } from '@/modules/shared/dto/pagination-query.dto';
import { BrokerDocumentType } from '@/shared/enums/broker-document-type';
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { PaginationService } from '../shared/service/pagination.service';
import { CreateBrokerCertificateDto } from './dto/request/create-broker_certificate.dto';
import { UpdateBrokerCertificateDto } from './dto/request/update-broker_certificate.dto';
import { BrokerCertificate } from './entities/broker_certificate.entity';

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

  async createAfterUploadedFiles(
    broker: BrokerEntity,
    uploadedFiles: Array<string>,
    certificatesMetadata: Array<string>,
    entityManager?: EntityManager,
  ) {
    const certificateDto: CreateBrokerCertificateDto[] = uploadedFiles.map(
      (file, index) => ({
        certificateType: certificatesMetadata[index] as BrokerDocumentType,
        url: file,
      }),
    );

    return this.createMany(broker.id, certificateDto, entityManager);
  }

  async createMany(
    brokerId: number,
    dtos: CreateBrokerCertificateDto[],
    entityManager?: EntityManager,
  ) {
    const certificates = dtos.map((dto) => ({
      certificateType: dto.certificateType,
      url: dto.url,
      broker: { id: brokerId },
    }));

    if (entityManager) {
      return entityManager.save(BrokerCertificate, certificates);
    }

    return this.brokerCertificateRepository.save(certificates);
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

  async findByBrokerId(brokerId: number) {
    return this.brokerCertificateRepository.find({
      where: { broker: { id: brokerId } },
    });
  }

  async findByUserId(userId: number) {
    return this.brokerCertificateRepository.find({
      where: { broker: { user: { id: userId } } },
    });
  }
}
