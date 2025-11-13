import { CurrentUser } from '@/core/decorator/user.decorator';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Public } from '../shared/constant/meta-data';
import { UserEntity } from '../users/entities/user.entity';
import { CreateSupportTicketDto } from './dto/create-support-tickets.dto';
import { FilterSupportTicketsDto } from './dto/filter-support-tickets-dto';
import { SupportTicketsService } from './support-tickets.service';

@Controller({
  version: '1',
  path: 'support-tickets',
})
@ApiTags('PUBLIC_Support_Tickets')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
export class SupportTicketsController {
  constructor(private readonly supportTicketsService: SupportTicketsService) {}

  @Post()
  @Public()
  @ApiBody({ type: CreateSupportTicketDto })
  async create(@Body() input: CreateSupportTicketDto) {
    return this.supportTicketsService.create(input);
  }

  @Get()
  async getList(@CurrentUser() user: UserEntity) {
    const filter: FilterSupportTicketsDto = {
      phone: user.phone,
    };
    return this.supportTicketsService.findAll(filter);
  }

  @Delete(':id')
  async deleteSupportTicket(@Param('id') id: number) {
    return this.supportTicketsService.deleteById(id);
  }
}
