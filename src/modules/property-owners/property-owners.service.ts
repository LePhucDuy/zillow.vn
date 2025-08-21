import { Injectable } from '@nestjs/common';
import { CreatePropertyOwnerDto } from './dto/create-property-owner.dto';
import { UpdatePropertyOwnerDto } from './dto/update-property-owner.dto';

@Injectable()
export class PropertyOwnersService {
  create(createPropertyOwnerDto: CreatePropertyOwnerDto) {
    return 'This action adds a new propertyOwner';
  }

  findAll() {
    return `This action returns all propertyOwners`;
  }

  findOne(id: number) {
    return `This action returns a #${id} propertyOwner`;
  }

  update(id: number, updatePropertyOwnerDto: UpdatePropertyOwnerDto) {
    return `This action updates a #${id} propertyOwner`;
  }

  remove(id: number) {
    return `This action removes a #${id} propertyOwner`;
  }
}
