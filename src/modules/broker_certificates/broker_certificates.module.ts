import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BrokerEntity } from '../brokers/entities/broker.entity';
import { BrokerCertificateFilesService } from './broker-certificate-files.service';
import { BrokerCertificatesAdminController } from './broker_certificates.admin.controller';
import { BrokerCertificatesController } from './broker_certificates.controller';
import { BrokerCertificatesService } from './broker_certificates.service';
import { BrokerCertificate } from './entities/broker_certificate.entity';
import { BrokerRemovedListener } from './listeners/broker-removed.listener';

@Module({
  imports: [TypeOrmModule.forFeature([BrokerCertificate, BrokerEntity])],
  controllers: [
    BrokerCertificatesController,
    BrokerCertificatesAdminController,
  ],
  providers: [
    BrokerCertificatesService,
    BrokerCertificateFilesService,
    BrokerRemovedListener,
  ],
  exports: [BrokerCertificatesService, BrokerCertificateFilesService],
})
export class BrokerCertificatesModule {}
