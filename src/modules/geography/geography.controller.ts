import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { GeographyService } from './geography.service';
import { ProvinceResponseDto } from './dto/province-response.dto';
import { WardResponseDto } from './dto/ward-response.dto';
import { Public } from '../shared/constant/meta-data';

@Controller({
  path: 'provinces',
  version: '1',
})
@ApiTags('Geographic Data')
@Public()
export class GeographyController {
  constructor(private readonly geographyService: GeographyService) {}

  @Get()
  @ApiOperation({ summary: 'Get all provinces' })
  @ApiResponse({
    status: 200,
    description: 'Returns a list of all provinces',
    type: [ProvinceResponseDto],
  })
  async getAllProvinces(): Promise<ProvinceResponseDto[]> {
    const provinces = await this.geographyService.getAllProvinces();
    return ProvinceResponseDto.fromEntities(provinces);
  }

  @Get('/:provinceCode/wards')
  @ApiOperation({ summary: 'Get wards by province code' })
  @ApiParam({
    name: 'provinceCode',
    description: 'Code of the province to get wards for',
    required: true,
  })
  @ApiResponse({
    status: 200,
    description: 'Returns a list of wards for the specified province',
    type: [WardResponseDto],
  })
  @ApiResponse({
    status: 404,
    description: 'Province not found',
  })
  async getWardsByProvinceCode(
    @Param('provinceCode') provinceCode: string,
  ): Promise<WardResponseDto[]> {
    const wards =
      await this.geographyService.getWardByProvinceCode(provinceCode);
    return WardResponseDto.fromEntities(wards);
  }
}
