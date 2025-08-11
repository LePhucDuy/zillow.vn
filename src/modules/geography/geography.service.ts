import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ProvinceEntity } from './entities/province.entity';
import { Repository } from 'typeorm';
import { WardEntity } from './entities/ward.entity';

@Injectable()
export class GeographyService {
  constructor(
    @InjectRepository(ProvinceEntity)
    private readonly provinceRepository: Repository<ProvinceEntity>,
  ) {}

  async getAllProvinces(): Promise<ProvinceEntity[]> {
    return this.provinceRepository.find({
      order: {
        code: 'ASC',
      },
    });
  }
  async getProvinceByCode(code: string): Promise<ProvinceEntity | null> {
    return this.provinceRepository.findOne({
      where: { code },
    });
  }

  async getWardByProvinceCode(code: string): Promise<WardEntity[]> {
    const province = await this.provinceRepository.findOne({
      where: { code },
      relations: { wards: true },
    });
    if (!province) {
      throw new Error(`Province with code ${code} not found`);
    }
    return province.wards;
  }
}
