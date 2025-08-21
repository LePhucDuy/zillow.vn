import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
} from '@nestjs/common';
import { PropertiesService } from './properties.service';
import { CreatePropertyDto } from './dto/create-property.dto';
import { UpdatePropertyDto } from './dto/update-property.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';
import { Roles } from '../shared/constant/meta-data';
import { UserRole } from '@/shared/enums/user.enum';

@Controller({
  path: 'admin/properties',
  version: '1',
})
@ApiBearerAuth()
@ApiTags('[Admin] Properties')
@UseGuards(JwtAuthGuard)
@Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.MODERATOR)
export class PropertiesAdminController {
  constructor(private readonly propertiesService: PropertiesService) {}

  @Get()
  async paginate(@Query() paginationQuery: PaginationQueryDto) {
    return await this.propertiesService.paginate(paginationQuery);
  }

  @Delete(':id')
  async remove(@Param('id') id: number) {
    return await this.propertiesService.remove(id);
  }
}
