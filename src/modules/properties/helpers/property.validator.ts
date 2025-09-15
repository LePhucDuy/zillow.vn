import { isValidSlug } from '@/core/utils/slug.util';
import { CreatePropertyDto } from '@/modules/properties/dto/request/create-property.dto';
import { UpdatePropertyDto } from '@/modules/properties/dto/request/update-property.dto';
import { PropertyEntity } from '@/modules/properties/entities/property.entity';
import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';

@Injectable()
export class PropertyValidator {
  constructor(
    @InjectRepository(PropertyEntity)
    private readonly propertyRepository: Repository<PropertyEntity>,
  ) {}

  async validateCreate(dto: CreatePropertyDto) {
    await this.ensureUnique(
      'uniqueIdentifier',
      dto.uniqueIdentifier,
      'Số tờ/Thửa đã tồn tại',
    );
    await this.validateSlug(dto.slug);
  }

  async validateUpdate(dto: UpdatePropertyDto, id: number) {
    if (dto.uniqueIdentifier) {
      await this.ensureUnique(
        'uniqueIdentifier',
        dto.uniqueIdentifier,
        'Số tờ/Thửa đã tồn tại',
        id,
      );
    }
    if (dto.slug) {
      await this.validateSlug(dto.slug);
    }
  }

  private async ensureUnique(
    field: keyof PropertyEntity,
    value: any,
    errorMessage: string,
    id?: number,
  ) {
    if (!value) return;
    const exists = await this.propertyRepository.findOne({
      where: { [field]: value, ...(id ? { id: Not(id) } : {}) },
    });
    if (exists) throw new ConflictException(errorMessage);
  }

  private async validateSlug(slug: string) {
    if (!isValidSlug(slug)) {
      throw new ConflictException(
        'Slug không hợp lệ. Chỉ dùng chữ thường, số và gạch ngang.',
      );
    }
    await this.ensureUnique('slug', slug, 'slug đã tồn tại');
  }
}
