import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { PropertyOwnersService } from './property-owners.service';
import { CreatePropertyOwnerDto } from './dto/request/create-property-owner.dto';
import { UpdatePropertyOwnerDto } from './dto/request/update-property-owner.dto';

@Controller('property-owners')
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

  @Get(':cccd/:fullName')
  async findOwnerByInfo(
    @Param('cccd') cccd: string,
    @Param('fullName') fullName: string,
  ) {
    return this.propertyOwnersService.findByNationalIdAndNameOrFail(
      cccd,
      fullName,
    );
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
