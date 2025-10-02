import { Body, Controller, Post } from '@nestjs/common';
import { ApiBody, ApiTags } from '@nestjs/swagger';
import { Public } from '../shared/constant/meta-data';
import { SupportTicketsService } from './support-tickets.service';
import { CreateSupportTicketDto } from './dto/create-support-tickets.dto';

@Controller({
  version: '1',
  path: 'support-tickets',
})
@ApiTags('[PUBLIC] Support Tickets')
@Public()
export class SupportTicketsController {
  constructor(private readonly supportTicketsService: SupportTicketsService) {}

  @Post()
  @ApiBody({ type: CreateSupportTicketDto })
  async create(@Body() input: CreateSupportTicketDto) {
    return this.supportTicketsService.create(input);
  }
}
