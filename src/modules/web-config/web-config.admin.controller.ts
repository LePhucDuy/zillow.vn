import { UserRole } from '@/shared/enums/user.enum';
import { Body, Controller, Put, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Roles } from '../shared/constant/meta-data';
import { UpsertWebConfigDto } from './dto/request/upsert-web-config.dto';
import { WebConfigResponseDto } from './dto/response/web-config-response.dto';
import { WebConfigService } from './web-config.service';

@Controller({
  path: 'admin/web-config',
  version: '1',
})
@ApiBearerAuth()
@ApiTags('ADMIN_Web_Config')
@UseGuards(JwtAuthGuard)
@Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.MODERATOR)
export class WebConfigAdminController {
  constructor(private readonly webConfigService: WebConfigService) {}

  @Put()
  async upsertConfig(
    @Body() dto: UpsertWebConfigDto,
  ): Promise<WebConfigResponseDto> {
    const config = await this.webConfigService.upsertConfig(dto);
    return WebConfigResponseDto.fromEntity(config);
  }
}
