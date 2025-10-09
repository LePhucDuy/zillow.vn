import { Controller, Get } from '@nestjs/common';
import { WebConfigService } from './web-config.service';
import { WebConfigResponseDto } from './dto/response/web-config-response.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Public } from '../shared/constant/meta-data';

@Controller({
  path: 'web-config',
  version: '1',
})
@ApiBearerAuth()
@ApiTags('Web_Config')
export class WebConfigController {
  constructor(private readonly webConfigService: WebConfigService) {}

  @Get()
  @Public()
  async getConfig(): Promise<WebConfigResponseDto> {
    const config = await this.webConfigService.getConfig();
    return WebConfigResponseDto.fromEntity(config);
  }
}
