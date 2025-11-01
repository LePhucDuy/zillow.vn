import { PartialType } from '@nestjs/swagger';
import { CreateServiceFeeDto } from './create-service-fee.dto';

export class UpdateServiceFeeDto extends PartialType(CreateServiceFeeDto) {}
