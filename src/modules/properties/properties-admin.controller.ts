import { UserRole } from '@/shared/enums/user.enum';
import {
  Controller,
  Get,
  NotFoundException,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { CountListingsDto } from '../listings/dto/request/count-listings.dto';
import { Roles } from '../shared/constant/meta-data';
import { PropertyPaginateUserDto } from './dto/request/property-paginate.dto';
import { CountPropertiesResponseDto } from './dto/response/count-properties-response-dto';
import {
  PropertyDetailResponseDto,
  PropertyPaginationResponseDto,
  PropertyResponseDto,
} from './dto/response/properties-response.dto';
import { PropertiesService } from './properties.service';

@Controller({
  path: 'admin/properties',
  version: '1',
})
@ApiTags('[ADMIN] Properties')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.MODERATOR)
export class PropertiesAdminController {
  constructor(private readonly propertiesService: PropertiesService) {}

  @Get('count-properties')
  async countProperties(
    @Query() countListingsDto: CountListingsDto,
  ): Promise<CountPropertiesResponseDto[]> {
    return await this.propertiesService.countProperties(countListingsDto);
  }
  @Get(':id')
  async findOne(@Param('id') id: number): Promise<PropertyDetailResponseDto> {
    const entity = await this.propertiesService.findOne({ where: { id } });
    if (!entity) {
      throw new NotFoundException(`Property with id ${id} not found`);
    }
    return PropertyDetailResponseDto.fromEntity(entity);
  }

  @Get()
  async paginate(
    @Query() filter: PropertyPaginateUserDto,
  ): Promise<PropertyPaginationResponseDto> {
    const { meta, result } = await this.propertiesService.paginate(filter);

    return {
      meta,
      result: PropertyResponseDto.fromEntities(result),
    };
  }
}
