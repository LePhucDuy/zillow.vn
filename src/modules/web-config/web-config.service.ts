import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { WebConfigEntity } from './entities/web-config.entity';
import { Repository } from 'typeorm';
import { UpsertWebConfigDto } from './dto/request/upsert-web-config.dto';
import { BaseService } from '../shared/service/base.service';

@Injectable()
export class WebConfigService extends BaseService<WebConfigEntity> {
  constructor(
    @InjectRepository(WebConfigEntity)
    private readonly repo: Repository<WebConfigEntity>,
  ) {
    super(repo);
  }

  async getConfig(): Promise<WebConfigEntity> {
    const config = await this.repo.findOne({ where: { id: 1 } });
    if (!config) {
      throw new NotFoundException('Không tìm thay cấu hình web');
    }
    return config;
  }

  async upsertConfig(dto: UpsertWebConfigDto): Promise<WebConfigEntity> {
    let config = await this.repo.findOne({ where: { id: 1 } });

    if (!config) {
      config = this.repo.create({ id: 1, ...dto });
    } else {
      Object.assign(config, dto);
    }

    return this.repo.save(config);
  }
}
