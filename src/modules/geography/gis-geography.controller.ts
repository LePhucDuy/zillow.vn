import { Controller, Get, Param } from '@nestjs/common';
import { GisGeographyService } from './gis-geography.service';
import { ApiTags } from '@nestjs/swagger';

@Controller({
  path: 'gis-geography',
  version: '1',
})
@ApiTags('GIS Geography')
export class GisGeographyController {
  constructor(private readonly gisGeographyService: GisGeographyService) {}

  @Get(':provinceCode')
  async getProvince(@Param('provinceCode') provinceCode: string) {
    return this.gisGeographyService.getProvince(provinceCode);
  }

  @Get('ward/:wardCode')
  async getWard(@Param('wardCode') wardCode: string) {
    return this.gisGeographyService.getWard(wardCode);
  }
}
