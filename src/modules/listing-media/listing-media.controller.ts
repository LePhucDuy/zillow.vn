import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CreateListingMediaDto } from './dto/request/create-listing-media.dto';
import { UpdateListingMediaDto } from './dto/request/update-listing-media.dto';
import { ListingMediasService } from './listing-media.service';

@Controller('listing-medias')
@ApiTags('Listing_Media')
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
