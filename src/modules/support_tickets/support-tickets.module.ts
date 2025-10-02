import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SupportTicketEntity } from './entities/support-tickets.entity';
import { AdminSupportTicketsController } from './admin-support-tickets.controller';
import { SupportTicketsController } from './support-tickets.controller';
import { SupportTicketsService } from './support-tickets.service';

@Module({
  imports: [TypeOrmModule.forFeature([SupportTicketEntity])],
  controllers: [AdminSupportTicketsController, SupportTicketsController],
  providers: [SupportTicketsService],
})
export class SupportTicketsModule {}
