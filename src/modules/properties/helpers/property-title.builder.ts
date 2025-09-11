import { ListingCategoryEntity } from '@/modules/listing-categories/entities/listing-category.entity';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class PropertyTitleBuilder {
  constructor(
    @InjectRepository(ListingCategoryEntity)
    private readonly propertyTypeRepository: Repository<ListingCategoryEntity>,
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
