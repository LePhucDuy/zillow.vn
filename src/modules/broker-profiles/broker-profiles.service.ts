import {
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateBrokerProfileDto } from './dto/request/create-broker-profile.dto';
import { UpdateBrokerProfileDto } from './dto/request/update-broker-profile.dto';
import { BaseService } from '../shared/service/base.service';
import { BrokerProfileEntity } from './entities/broker-profile.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { BrokersService } from '../brokers/brokers.service';

@Injectable()
export class BrokerProfilesService extends BaseService<BrokerProfileEntity> {
  constructor(
    @InjectRepository(BrokerProfileEntity)
    private readonly brokerProfileRepository: Repository<BrokerProfileEntity>,

    @Inject(forwardRef(() => BrokersService))
    private readonly brokerService: BrokersService,
  ) {
    super(brokerProfileRepository);
  }
  async create(dto: CreateBrokerProfileDto) {
    const broker = await this.brokerService.findOne({
      where: { id: dto.brokerId },
    });
    if (!broker) throw new NotFoundException('Broker not found');

    const profile = this.brokerProfileRepository.create(dto);
    await this.brokerProfileRepository.save(profile);

    return profile;
  }

  async createMany(dtos: CreateBrokerProfileDto[]) {
    // console.log('dtos', dtos);
    const entities = dtos.map((dto) =>
      this.brokerProfileRepository.create({
        brokerId: dto.brokerId,
        broker: { id: dto.brokerId } as any,
        banner: dto.banner,
        description: dto.description,
      }),
    );
    return await this.brokerProfileRepository.save(entities);
  }

  findAll() {
    return this.brokerProfileRepository.find({ relations: ['broker'] });
  }

  async update(
    brokerId: number,
    dto: UpdateBrokerProfileDto,
    manager?: EntityManager,
  ): Promise<BrokerProfileEntity> {
    const repo = manager
      ? manager.getRepository(BrokerProfileEntity)
      : this.brokerProfileRepository;

    let profile = await repo.findOne({ where: { brokerId } });

    if (!profile) {
      profile = repo.create({
        ...dto,
        brokerId,
      });
    } else {
      repo.merge(profile, dto);
    }

    return repo.save(profile);
  }

  async remove(id: number) {
    const profile = await this.brokerProfileRepository.findOneBy({ id });
    if (!profile) throw new NotFoundException('Broker profile not found');

    await this.brokerProfileRepository.remove(profile);
    return { message: 'Broker profile removed successfully' };
  }
}
