import { UserRole } from '@/shared/enums/user.enum';
import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Public, Roles } from '../shared/constant/meta-data';
import { FindLandAppraisalDto } from './dto/find-land-appraisal.dto';
import { ProcessFileDto } from './dto/process-file.dto';
import { UploadFileDto } from './dto/upload-file.dto';
import { LandAppraisalManagementService } from './land-appraisal-management.service';

@Controller({
  path: 'admin/land-appraisal-management',
  version: '1',
})
@ApiTags('ADMIN_Land_Appraisal_Management')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.MODERATOR)
export class LandAppraisalManagementController {
  constructor(
    private readonly landAppraisalMangementService: LandAppraisalManagementService,
  ) {}

  @Post('import')
  @UseInterceptors(FileInterceptor('file'))
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: UploadFileDto })
  processFile(
    @Body() processFileDto: ProcessFileDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.landAppraisalMangementService.processUploadedFile(
      file,
      processFileDto.provinceCode,
    );
  }

  @Get()
  findAll() {
    return this.landAppraisalMangementService.findAll();
  }

  @Get('matching')
  @Public()
  findLandAppraisals(@Query() query: FindLandAppraisalDto) {
    return this.landAppraisalMangementService.findByProvinceAndWardCode(
      query.provinceCode,
      query.ward,
      query.streetName,
    );
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.landAppraisalMangementService.findOne(id);
  }
}
