import { CurrentUser } from '@/core/decorator/user.decorator';
import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UserEntity } from '../users/entities/user.entity';
import { UserAnalyticsService } from './user-analytics.service';

@Controller('user-analytics')
@ApiBearerAuth()
@ApiTags('User_Analytics')
@UseGuards(JwtAuthGuard)
export class UserAnalyticsController {
  constructor(private readonly userAnalyticsService: UserAnalyticsService) {}

  @Get('listing-count')
  getListingCount(@CurrentUser() user: UserEntity) {
    return this.userAnalyticsService.getListingCount(user.id);
  }
  @Get('listing-category-count')
  getPropertiesCount(@CurrentUser() user: UserEntity) {
    return this.userAnalyticsService.getListingCategoryCount(user.id);
  }
}
