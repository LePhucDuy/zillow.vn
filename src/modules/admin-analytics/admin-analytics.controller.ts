import { UserRole } from '@/shared/enums/user.enum';
import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CountListingsCategoryResponseDto } from '../listing-categories/dto/response/count-listings-category-response-dto';
import { CountListingsDto } from '../listings/dto/request/count-listings.dto';
import { CountPropertiesResponseDto } from '../properties/dto/response/count-properties-response-dto';
import { Roles } from '../shared/constant/meta-data';
import { CountUserDto } from '../users/dto/request/count-user.dto';
import { CountUserResponseDto } from '../users/dto/response/count-users.response.dto';
import { AdminAnalyticsService } from './admin-analytics.service';

@Controller({
  path: 'admin/analytics',
  version: '1',
})
@ApiBearerAuth()
@ApiTags('Admin_Analytics')
@UseGuards(JwtAuthGuard)
@Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.MODERATOR)
export class AdminAnalyticsController {
  constructor(private readonly adminAnalyticsService: AdminAnalyticsService) {}

  @Get('count-listings')
  async countListings(@Query() countListingsDto: CountListingsDto) {
    return await this.adminAnalyticsService.getListingCount(countListingsDto);
  }

  @Get('count-properties')
  async countProperties(): Promise<CountPropertiesResponseDto> {
    return await this.adminAnalyticsService.getPropertiesCount();
  }

  @Get('count-user')
  userCount(
    @Query() analyticsDto: CountUserDto,
  ): Promise<CountUserResponseDto> {
    return this.adminAnalyticsService.getUserCount(analyticsDto);
  }

  @Get('count-listings-category')
  async countListingCategory(): Promise<CountListingsCategoryResponseDto[]> {
    return await this.adminAnalyticsService.getListingCategoryCount();
  }
}
