import { UserRole } from '@/shared/enums/user.enum';
import { Controller, Delete, Get, Param, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../shared/constant/meta-data';
import { ListingSnapshotsService } from './listing-snapshots.service';

@Controller({
  path: 'admin/listing-snapshots',
  version: '1',
})
@ApiBearerAuth()
@ApiTags('ADMIN_Listing_Snapshots')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.MODERATOR)
export class ListingSnapshotsController {
  constructor(
    private readonly listingSnapshotsService: ListingSnapshotsService,
  ) {}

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
