import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { PropertyTypeService } from './property-types.service';
import { CreatePropertyTypeDto } from './dto/request/create-property-type.dto';
import { UpdatePropertyTypeDto } from './dto/request/update-property-type.dto';
import { ApiTags } from '@nestjs/swagger';
import { Public } from '../shared/constant/meta-data';

@Controller({
  path: 'property-types',
  version: '1',
})
@ApiTags('Property Types')
@Public()
export class PropertyTypeController {
  constructor(private readonly propertyTypeService: PropertyTypeService) {}

  @Post()
  create(@Body() createPropertyTypeDto: CreatePropertyTypeDto) {
    return this.propertyTypeService.create(createPropertyTypeDto);
  }

  @Get()
  findAll() {
    return this.propertyTypeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.propertyTypeService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updatePropertyTypeDto: UpdatePropertyTypeDto,
  ) {
    return this.propertyTypeService.update(+id, updatePropertyTypeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.propertyTypeService.remove(+id);
  }
}
