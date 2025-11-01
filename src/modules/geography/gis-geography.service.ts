import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GisProvinceEntity } from './entities/gis-province.entity';
import { GisWardEntity } from './entities/gis-ward.entity';

@Injectable()
export class GisGeographyService {
  constructor(
    @InjectRepository(GisProvinceEntity)
    private readonly gisProvinceRepository: Repository<GisProvinceEntity>,
    @InjectRepository(GisWardEntity)
    private readonly gisWardRepository: Repository<GisWardEntity>,
  ) {}

  async getProvince(provinceCode: string): Promise<GisProvinceEntity | null> {
    return this.gisProvinceRepository.findOne({
      where: { provinceCode: provinceCode },
    });
  }

  async getWard(wardCode: string): Promise<GisWardEntity | null> {
    return this.gisWardRepository.findOne({
      where: {
        wardCode: wardCode,
      },
    });
  }
}
