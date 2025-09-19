import { Controller, Get, Body, Put, UseGuards } from '@nestjs/common';
import { WebConfigService } from './web-config.service';
import { WebConfigResponseDto } from './dto/response/web-config-response.dto';
import { UpsertWebConfigDto } from './dto/request/upsert-web-config.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Public, Roles } from '../shared/constant/meta-data';
import { UserRole } from '@/shared/enums/user.enum';

@Controller({
  path: 'web-config',
  version: '1',
})
@ApiBearerAuth()
@ApiTags('Web Config')
export class WebConfigController {
  constructor(private readonly webConfigService: WebConfigService) {}

  @Get()
  @Public()
  async getConfig(): Promise<WebConfigResponseDto> {
    const config = await this.webConfigService.getConfig();
    return WebConfigResponseDto.fromEntity(config);
  }
}
