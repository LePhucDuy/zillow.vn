import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { UpdateListingHistoriesService } from './update-listing-histories.service';
import { CreateUpdateListingHistoryDto } from './dto/request/create-update-listing-history.dto';
import { UpdateUpdateListingHistoryDto } from './dto/request/update-update-listing-history.dto';

@Controller('update-listing-histories')
export class UpdateListingHistoriesController {
  constructor(
    private readonly updateListingHistoriesService: UpdateListingHistoriesService,
  ) {}

  @Post()
  create(@Body() createUpdateListingHistoryDto: CreateUpdateListingHistoryDto) {
    return this.updateListingHistoriesService.create(
      createUpdateListingHistoryDto,
    );
  }

  @Get()
  findAll() {
    return this.updateListingHistoriesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.updateListingHistoriesService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateUpdateListingHistoryDto: UpdateUpdateListingHistoryDto,
  ) {
    return this.updateListingHistoriesService.update(
      +id,
      updateUpdateListingHistoryDto,
    );
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.updateListingHistoriesService.remove(+id);
  }
}
