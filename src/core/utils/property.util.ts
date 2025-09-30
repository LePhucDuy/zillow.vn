import { ProvinceEntity } from '@/modules/geography/entities/province.entity';
import { WardEntity } from '@/modules/geography/entities/ward.entity';
import { CreatePropertyDto } from '@/modules/properties/dto/request/create-property.dto';
import { StringUtil } from '@/shared/utils/string.util';

export class PropertyUtil {
  static buildPropertyData(
    dto: CreatePropertyDto,
    province: ProvinceEntity,
    ward: WardEntity,
  ) {
    const uniqueIdentifier = `${province.code}_${dto.uniqueIdentifier}`;
    const title = `${dto.address}, ${ward.name}, ${province.name}`;
    const slug = StringUtil.generateSlug(title) + '-' + uniqueIdentifier;

    return {
      ...dto,
      uniqueIdentifier,
      title,
      slug,
      province,
      ward,
    };
  }
}
