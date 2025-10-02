import { UserRole } from '@/shared/enums/user.enum';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiBody } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../shared/constant/meta-data';
import { SupportTicketsService } from './support-tickets.service';
import { CurrentUser } from '@/core/decorator/user.decorator';
import { UserEntity } from '../users/entities/user.entity';
import { UpdateSupportTicketDto } from './dto/update-support-tickets.dto';
import { FilterSupportTicketsDto } from './dto/filter-support-tickets-dto';

@Controller({
  version: '1',
  path: 'admin/support-tickets',
})
@ApiTags('[ADMIN] Support Tickets')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.MODERATOR)
export class AdminSupportTicketsController {
  constructor(private readonly supportTicketsService: SupportTicketsService) {}

  @Patch(':id')
  @ApiBody({ type: UpdateSupportTicketDto })
  async updateSupportTicket(
    @Param('id') id: number,
    @CurrentUser() user: UserEntity,
    @Body() updateSupportTicketDto: UpdateSupportTicketDto,
  ) {
    return this.supportTicketsService.updateSupportTicket(
      id,
      user,
      updateSupportTicketDto,
    );
  }

  @Delete(':id')
  async deleteSupportTicket(@Param('id') id: number) {
    return this.supportTicketsService.deleteById(id);
  }

  @Get(':id')
  async getSupportTicketById(@Param('id') id: number) {
    return this.supportTicketsService.findById(id);
  }

  @Get()
  async getAllSupportTickets(@Query() filter: FilterSupportTicketsDto) {
    return await this.supportTicketsService.findAll(filter);
  }
}
