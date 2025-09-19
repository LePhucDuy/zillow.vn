import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { CreateListingSnapshotDto } from './dto/request/create-listing-snapshot.dto';
import { ListingSnapshotsService } from './listing-snapshots.service';
import { CurrentUser } from '@/core/decorator/user.decorator';
import { UserEntity } from '../users/entities/user.entity';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller({
  path: 'listing-snapshots',
  version: '1',
})
@ApiBearerAuth()
@ApiTags('Listing Snapshots')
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
  findLatestSnapshotsByUser(
    @CurrentUser() user: UserEntity,
    @Param('listingId') listingId: number,
  ) {
    return this.listingSnapshotsService.findLatestSnapshotsByUser(
      user.id,
      listingId,
    );
  }
}
