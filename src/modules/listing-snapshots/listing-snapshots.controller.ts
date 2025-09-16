import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { CreateListingSnapshotDto } from './dto/request/create-listing-snapshot.dto';
import { ListingSnapshotsService } from './listing-snapshots.service';

@Controller('listing-snapshots')
export class ListingSnapshotsController {
  constructor(
    private readonly listingSnapshotsService: ListingSnapshotsService,
  ) {}

  @Post()
  create(@Body() createListingSnapshotDto: CreateListingSnapshotDto) {
    return this.listingSnapshotsService.create(createListingSnapshotDto);
  }

  @Get()
  findAll() {
    return this.listingSnapshotsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.listingSnapshotsService.findById(+id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.listingSnapshotsService.remove(+id);
  }
}
