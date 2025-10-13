import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { PublicAnalyticsService } from './public-analytics.service';
import { AnalyticsDto } from './dto/response/analytics-response.dto';
import { Public } from '../shared/constant/meta-data';

@Controller({
  path: 'public-analytics',
  version: '1',
})
@ApiTags('Public Analytics')
export class PublicAnalyticsController {
  constructor(private readonly analyticsService: PublicAnalyticsService) {}

  @Get('analytics-count')
  @Public()
  @ApiOperation({ summary: 'Get analytics count' })
  @ApiResponse({
    status: 200,
    description: 'Returns the analytics count',
    type: AnalyticsDto,
  })
  async getAnalyticsCount(): Promise<AnalyticsDto> {
    return await this.analyticsService.getAnalyticsCount();
  }
}
