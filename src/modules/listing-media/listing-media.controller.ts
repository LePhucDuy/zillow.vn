import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { ListingMediasService } from './listing-media.service';
import { CreateListingMediaDto } from './dto/request/create-listing-media.dto';
import { UpdateListingMediaDto } from './dto/request/update-listing-media.dto';

@Controller('listing-medias')
export class ListingMediaController {
  constructor(private readonly listingMediaService: ListingMediasService) {}

  @Post()
  async create(@Body() createListingMediaDto: CreateListingMediaDto) {
    return this.listingMediaService.create(createListingMediaDto);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.listingMediaService.findOne(id);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateListingMediaDto: UpdateListingMediaDto,
  ) {
    return this.listingMediaService.update(id, updateListingMediaDto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.listingMediaService.remove(id);
  }
}
