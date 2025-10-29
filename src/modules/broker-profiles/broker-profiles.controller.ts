import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { BrokerProfilesService } from './broker-profiles.service';
import { CreateBrokerProfileDto } from './dto/request/create-broker-profile.dto';
import { UpdateBrokerProfileDto } from './dto/request/update-broker-profile.dto';

@Controller('broker-profiles')
export class BrokerProfilesController {
  constructor(private readonly brokerProfilesService: BrokerProfilesService) {}

  @Post()
  create(@Body() createBrokerProfileDto: CreateBrokerProfileDto) {
    return this.brokerProfilesService.create(createBrokerProfileDto);
  }

  @Get()
  findAll() {
    return this.brokerProfilesService.findAll();
  }

  // @Get(':id')
  // findOne(@Param('id') id: number) {
  //   return this.brokerProfilesService.findOne(id);
  // }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateBrokerProfileDto: UpdateBrokerProfileDto,
  ) {
    return this.brokerProfilesService.update(+id, updateBrokerProfileDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.brokerProfilesService.remove(+id);
  }
}
