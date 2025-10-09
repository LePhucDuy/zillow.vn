import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreateListingSnapshotDto } from './dto/request/create-listing-snapshot.dto';
import { ListingSnapshotListResponseDto } from './dto/response/listing-snapshot-response.dto';
import { ListingSnapshotsService } from './listing-snapshots.service';

@Controller({
  path: 'listing-snapshots',
  version: '1',
})
@ApiBearerAuth()
@ApiTags('Listing_Snapshots')
@UseGuards(JwtAuthGuard)
export class ListingSnapshotsController {
  constructor(
    private readonly listingSnapshotsService: ListingSnapshotsService,
  ) {}

  @Post()
  create(@Body() createListingSnapshotDto: CreateListingSnapshotDto) {
    return this.listingSnapshotsService.create(createListingSnapshotDto);
  }

  @Get(':listingId')
  async findLatestSnapshotsByUser(
    @Param('listingId') listingId: number,
  ): Promise<ListingSnapshotListResponseDto> {
    const snapshot =
      await this.listingSnapshotsService.findLatestSnapshots(listingId);
    return ListingSnapshotListResponseDto.fromEntity(snapshot);
  }
}
