import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CreatePropertyOwnerDto } from './dto/request/create-property-owner.dto';
import { UpdatePropertyOwnerDto } from './dto/request/update-property-owner.dto';
import { PropertyOwnersService } from './property-owners.service';

@Controller('property-owners')
@ApiTags('Property_Owner')
export class PropertyOwnersController {
  constructor(private readonly propertyOwnersService: PropertyOwnersService) {}

  @Post()
  create(@Body() createPropertyOwnerDto: CreatePropertyOwnerDto) {
    return this.propertyOwnersService.create(createPropertyOwnerDto);
  }

  @Get()
  findAll() {
    return this.propertyOwnersService.findAll();
  }
  @Get(':id')
  async findOne(@Param('id') id: number) {
    return this.propertyOwnersService.findOne({ where: { id } });
  }

  @Get(':cccd')
  async findOwnerByInfo(@Param('cccd') cccd: string) {
    return this.propertyOwnersService.findByNationalId(cccd);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updatePropertyOwnerDto: UpdatePropertyOwnerDto,
  ) {
    return this.propertyOwnersService.update(+id, updatePropertyOwnerDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.propertyOwnersService.remove(+id);
  }
}
