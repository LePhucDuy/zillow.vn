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
@ApiTags('[ADMIN] Web Config')
@UseGuards(JwtAuthGuard)
@Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.MODERATOR)
export class WebConfigAdminController {
  constructor(private readonly webConfigService: WebConfigService) {}

  @Get()
  @Public()
  async getConfig(): Promise<WebConfigResponseDto> {
    const config = await this.webConfigService.getConfig();
    return WebConfigResponseDto.fromEntity(config);
  }

  @Put()
  async upsertConfig(
    @Body() dto: UpsertWebConfigDto,
  ): Promise<WebConfigResponseDto> {
    const config = await this.webConfigService.upsertConfig(dto);
    return WebConfigResponseDto.fromEntity(config);
  }
}
