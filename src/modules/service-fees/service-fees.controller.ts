import { UserRole } from '@/shared/enums/user.enum';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Roles } from '../shared/constant/meta-data';
import { CreateServiceFeeDto } from './dto/create-service-fee.dto';
import { UpdateServiceFeeDto } from './dto/update-service-fee.dto';
import { ServiceFeesService } from './service-fees.service';

@Controller({
  path: 'service-fees',
  version: '1',
})
export class ServiceFeesController {
  constructor(private readonly serviceFeesService: ServiceFeesService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  create(@Body() createServiceFeeDto: CreateServiceFeeDto) {
    return this.serviceFeesService.create(createServiceFeeDto);
  }

  @Get()
  findAll() {
    return this.serviceFeesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.serviceFeesService.findOne(+id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  update(
    @Param('id') id: string,
    @Body() updateServiceFeeDto: UpdateServiceFeeDto,
  ) {
    return this.serviceFeesService.update(+id, updateServiceFeeDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  remove(@Param('id') id: string) {
    return this.serviceFeesService.remove(+id);
  }
}
