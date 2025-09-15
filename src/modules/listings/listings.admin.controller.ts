import {
  Controller,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  ParseIntPipe,
  Get,
  Query,
} from '@nestjs/common';
import { ListingsService } from './listings.service';
import { UpdateListingDto } from './dto/request/update-listing.dto';
import { ApiBearerAuth, ApiBody, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Roles } from '../shared/constant/meta-data';
import { UserRole } from '@/shared/enums/user.enum';
import { ListingRejectedDto } from './dto/request/listing-rejected.dto';
import { ListingStatus } from '@/shared/enums/listing-status.enum';
import { ListingEntity } from './entities/listing.entity';
import { CurrentUser } from '@/core/decorator/user.decorator';
import { UserEntity } from '../users/entities/user.entity';
import { ListingPaginateWithUserId } from './dto/request/listing-paginate.dto';
import { PaginationResult } from '../shared/interface/pagination-result.interface';
import { ListingListResponseDto } from './dto/response/listing-response.dto';
import { RolesGuard } from '../auth/guards/roles.guard';

@Controller({
  path: 'admin/listings',
  version: '1',
})
@ApiBearerAuth()
@ApiTags('[ADMIN] Listings')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.MODERATOR)
export class ListingsAdminController {
  constructor(private readonly listingsService: ListingsService) {}

  @Get()
  async paginate(
    @Query() filters: ListingPaginateWithUserId,
  ): Promise<PaginationResult<ListingListResponseDto>> {
    const { meta, result } = await this.listingsService.paginate(filters);
    return {
      result: ListingListResponseDto.fromEntities(result),
      meta,
    };
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateListingDto: UpdateListingDto,
    @CurrentUser() user: UserEntity,
  ) {
    return this.listingsService.update(+id, updateListingDto, user);
  }

  @Patch('mark-listing-approved/:id')
  approve(@Param('id') id: number) {
    return this.listingsService.updateStatus(id, ListingStatus.APPROVED);
  }

  @Patch('mark-listing-rejected/:id')
  @ApiBody({
    type: ListingRejectedDto,
  })
  reject(@Param('id') id: number, @Body() input: ListingRejectedDto) {
    return this.listingsService.updateStatus(
      id,
      ListingStatus.REJECTED,
      input.rejectedReason,
    );
  }

  @Patch(':id/featured')
  async markAsFeatured(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ListingEntity> {
    return this.listingsService.markAsFeatured(id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.listingsService.remove(+id);
  }
}
