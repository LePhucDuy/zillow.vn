import { PropertyTypeEntity } from '@/modules/property-types/entities/property-type.entity';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class PropertyTitleBuilder {
  constructor(
    @InjectRepository(PropertyTypeEntity)
    private readonly propertyTypeRepository: Repository<PropertyTypeEntity>,
  ) {}

  async buildTitle(
    propertyTypeId?: number,
    uniqueIdentifier?: string,
  ): Promise<string> {
    if (!propertyTypeId || !uniqueIdentifier) return '';
    const propertyType = await this.propertyTypeRepository.findOne({
      where: { id: propertyTypeId },
    });
    const typeName = propertyType?.name ?? '';
    return `${typeName} ${uniqueIdentifier}`;
  }
}
