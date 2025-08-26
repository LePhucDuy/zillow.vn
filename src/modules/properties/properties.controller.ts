import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
} from '@nestjs/common';
import { PropertiesService } from './properties.service';
import { ApiTags } from '@nestjs/swagger';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';
import { CreatePropertyDto } from './dto/request/create-property.dto';
import { UpdatePropertyDto } from './dto/request/update-property.dto';

@Controller({
  path: 'properties',
  version: '1',
})
@ApiTags('Properties')
export class PropertiesController {
  constructor(private readonly propertiesService: PropertiesService) {}

  @Post()
  async create(@Body() createPropertyDto: CreatePropertyDto) {
    return this.propertiesService.create(createPropertyDto);
  }

  @Get(':id')
  async findOne(@Param('id') id: number) {
    return this.propertiesService.findOne({ where: { id } });
  }

  @Patch(':id')
  async update(
    @Param('id') id: number,
    @Body() updatePropertyDto: UpdatePropertyDto,
  ) {
    return this.propertiesService.update(id, updatePropertyDto);
  }
  @Get()
  async paginate(@Query() paginationQuery: PaginationQueryDto) {
    return await this.propertiesService.paginate(paginationQuery);
  }

  @Delete(':id')
  async remove(@Param('id') id: number) {
    return await this.propertiesService.remove(id);
  }
}
