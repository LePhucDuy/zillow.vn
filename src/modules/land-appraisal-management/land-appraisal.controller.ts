import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Public } from '../shared/constant/meta-data';
import { FindLandAppraisalDto } from './dto/find-land-appraisal.dto';
import { LandAppraisalManagementService } from './land-appraisal-management.service';

@Controller({
  path: 'land-appraisal',
  version: '1',
})
@ApiTags('PUBLIC_Land_Appraisal')
@Public()
export class LandAppraisalController {
  constructor(
    private readonly landAppraisalMangementService: LandAppraisalManagementService,
  ) {}

  @Get('matching')
  findLandAppraisals(@Query() query: FindLandAppraisalDto) {
    return this.landAppraisalMangementService.findByProvinceAndWardCode(
      query.provinceCode,
      query.ward,
      query.streetName,
    );
  }
}
