import { Injectable } from '@nestjs/common';
import { CreateBrokerProfileDto } from './dto/request/create-broker-profile.dto';
import { UpdateBrokerProfileDto } from './dto/request/update-broker-profile.dto';
import { BaseService } from '../shared/service/base.service';
import { BrokerProfileEntity } from './entities/broker-profile.entity';

@Injectable()
export class BrokerProfilesService extends BaseService<BrokerProfileEntity> {
  create(createBrokerProfileDto: CreateBrokerProfileDto) {
    return 'This action adds a new brokerProfile';
  }

  findAll() {
    return `This action returns all brokerProfiles`;
  }

  update(id: number, updateBrokerProfileDto: UpdateBrokerProfileDto) {
    return `This action updates a #${id} brokerProfile`;
  }

  remove(id: number) {
    return `This action removes a #${id} brokerProfile`;
  }
}
