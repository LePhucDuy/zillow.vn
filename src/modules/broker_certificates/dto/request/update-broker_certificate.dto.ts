import { PartialType } from '@nestjs/swagger';
import { CreateBrokerCertificateDto } from './create-broker_certificate.dto';

export class UpdateBrokerCertificateDto extends PartialType(CreateBrokerCertificateDto) {}
