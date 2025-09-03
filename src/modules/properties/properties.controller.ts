import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  NotFoundException,
} from '@nestjs/common';
import { PropertiesService } from './properties.service';
import { ApiTags } from '@nestjs/swagger';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';
import { CreatePropertyDto } from './dto/request/create-property.dto';
import { UpdatePropertyDto } from './dto/request/update-property.dto';
import {
  PropertyDetailResponseDto,
  PropertyListResponseDto,
  PropertyPaginationResponseDto,
  PropertyResponseDto,
} from './dto/response/properties-response.dto';

@Controller({
  path: 'properties',
  version: '1',
})
@ApiTags('Properties')
export class PropertiesController {
  constructor(private readonly propertiesService: PropertiesService) {}

  @Post()
  async create(
    @Body() createPropertyDto: CreatePropertyDto,
  ): Promise<PropertyDetailResponseDto> {
    const entity = await this.propertiesService.create(createPropertyDto);
    return PropertyDetailResponseDto.fromEntity(entity);
  }

  @Get(':id')
  async findOne(@Param('id') id: number): Promise<PropertyDetailResponseDto> {
    const entity = await this.propertiesService.findOne({ where: { id } });
    if (!entity) {
      throw new NotFoundException(`Property with id ${id} not found`);
    }
    return PropertyDetailResponseDto.fromEntity(entity);
  }

  @Patch(':id')
  async update(
    @Param('id') id: number,
    @Body() updatePropertyDto: UpdatePropertyDto,
  ): Promise<PropertyDetailResponseDto> {
    const entity = await this.propertiesService.update(id, updatePropertyDto);
    return PropertyDetailResponseDto.fromEntity(entity);
  }

  @Get()
  async paginate(
    @Query() paginationQuery: PaginationQueryDto,
  ): Promise<PropertyPaginationResponseDto> {
    const { meta, result } =
      await this.propertiesService.paginate(paginationQuery);

    return {
      meta,
      result: PropertyResponseDto.fromEntities(result),
    };
  }

  @Delete(':id')
  async remove(@Param('id') id: number): Promise<void> {
    return await this.propertiesService.remove(id);
  }
}
