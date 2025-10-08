import { ListingStatus } from '@/shared/enums/listing-status.enum';
import { UserRole } from '@/shared/enums/user.enum';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../shared/constant/meta-data';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';
import { PaginationResult } from '../shared/interface/pagination-result.interface';
import { CountListingsDto } from './dto/request/count-listings.dto';
import { ListingPaginateWithUserId } from './dto/request/listing-paginate.dto';
import { ListingRejectedDto } from './dto/request/listing-rejected.dto';
import { CountListingsResponseDto } from './dto/response/count-listings-response-dto';
import { ListingListResponseDto } from './dto/response/listing-response.dto';
import { ListingEntity } from './entities/listing.entity';
import { ListingsService } from './listings.service';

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

  @Get('by-property/:slug')
  async paginateListingsBySlug(
    @Param('slug') slug: string,
    @Query() paginationDto: PaginationQueryDto,
  ): Promise<PaginationResult<ListingListResponseDto>> {
    const { meta, result } = await this.listingsService.paginateListingsBySlug(
      slug,
      paginationDto,
    );

    return {
      result: ListingListResponseDto.fromEntities(result),
      meta,
    };
  }

  @Get('count-listings')
  async countListings(
    @Query() countListingsDto: CountListingsDto,
  ): Promise<CountListingsResponseDto[]> {
    return await this.listingsService.countListings(countListingsDto);
  }

  // @Patch(':id')
  // update(
  //   @Param('id') id: string,
  //   @Body() updateListingDto: UpdateListingDto,
  //   @CurrentUser() user: UserEntity,
  // ) {
  //   return this.listingsService.update(+id, updateListingDto, user);
  // }

  @Patch(':id/mark-approved')
  approve(@Param('id') id: number) {
    return this.listingsService.updateStatus(id, ListingStatus.APPROVED);
  }

  @Patch(':id/mark-rejected')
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
