import { SupportTicketEntity } from '@/modules/support_tickets/entities/support-tickets.entity';
import { SupportTicketStatus } from '@/shared/enums/support-ticket.enum';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Raw, Repository } from 'typeorm';
import { PaginationService } from '../shared/service/pagination.service';
import { UserEntity } from '../users/entities/user.entity';
import { CreateSupportTicketDto } from './dto/create-support-tickets.dto';
import { FilterSupportTicketsDto } from './dto/filter-support-tickets-dto';
import { UpdateSupportTicketDto } from './dto/update-support-tickets.dto';

@Injectable()
export class SupportTicketsService {
  constructor(
    @InjectRepository(SupportTicketEntity)
    private readonly supportTicketRepository: Repository<SupportTicketEntity>,
    private readonly paginationService: PaginationService,
  ) {}

  async create(input: CreateSupportTicketDto): Promise<SupportTicketEntity> {
    const supportTicket = this.supportTicketRepository.create(input);
    return this.supportTicketRepository.save({ ...supportTicket });
  }

  async updateSupportTicket(
    id: number,
    user: UserEntity,
    input: UpdateSupportTicketDto,
  ): Promise<SupportTicketEntity> {
    const supportTicket = await this.supportTicketRepository.findOne({
      where: { id },
    });

    if (!supportTicket) {
      throw new Error(`Support ticket with id ${id} not found`);
    }

    supportTicket.responsedBy = user;
    supportTicket.responsedAt = new Date();
    supportTicket.status = SupportTicketStatus.RESPONDED;
    supportTicket.responsedMessage = input.responsedMessage;

    return this.supportTicketRepository.save(supportTicket);
  }

  async findById(id: number): Promise<SupportTicketEntity | null> {
    return this.supportTicketRepository.findOne({ where: { id } });
  }

  async findAll(filter: FilterSupportTicketsDto) {
    const { searchKey, status, phone } = filter;

    const baseWhere: any = {};

    if (status) {
      baseWhere.status = status;
    }

    if (phone) {
      baseWhere.phone = phone;
    }

    let where: any = baseWhere;

    if (searchKey) {
      const cleanSearch = searchKey.trim().toLowerCase();
      where = [
        {
          ...baseWhere,
          phone: Raw(
            (alias) =>
              `unaccent(lower(${alias})) ILIKE unaccent(lower('%${cleanSearch}%'))`,
          ),
        },
        {
          ...baseWhere,
          name: Raw(
            (alias) =>
              `unaccent(lower(${alias})) ILIKE unaccent(lower('%${cleanSearch}%'))`,
          ),
        },
        {
          ...baseWhere,
          email: Raw(
            (alias) =>
              `unaccent(lower(${alias})) ILIKE unaccent(lower('%${cleanSearch}%'))`,
          ),
        },
      ];
    }

    return this.paginationService.paginate(
      this.supportTicketRepository,
      filter,
      {
        where: where,
        relations: ['responsedBy'],
        order: { createdAt: 'DESC' },
      },
    );
  }

  async deleteById(id: number): Promise<void> {
    await this.supportTicketRepository.delete(id);
  }
}
