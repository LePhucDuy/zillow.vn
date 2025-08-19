import { Module } from '@nestjs/common';
import { BrokerCertificatesService } from './broker_certificates.service';
import { BrokerCertificatesController } from './broker_certificates.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BrokerCertificate } from './entities/broker_certificate.entity';
import { BrokerEntity } from '../brokers/entities/broker.entity';
import { BrokerCertificatesAdminController } from './broker_certificates.admin.controller';

@Module({
  imports: [TypeOrmModule.forFeature([BrokerCertificate, BrokerEntity])],
  controllers: [
    BrokerCertificatesController,
    BrokerCertificatesAdminController,
  ],
  providers: [BrokerCertificatesService],
  exports: [BrokerCertificatesService],
})
export class BrokerCertificatesModule {}
