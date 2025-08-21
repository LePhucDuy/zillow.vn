import { PartialType } from '@nestjs/swagger';
import { CreatePropertyOwnerDto } from './create-property-owner.dto';

export class UpdatePropertyOwnerDto extends PartialType(CreatePropertyOwnerDto) {}
