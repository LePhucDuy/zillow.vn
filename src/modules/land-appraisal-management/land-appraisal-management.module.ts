import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { LandAppraisalManagementController } from './land-appraisal-management.controller';
import { LandAppraisalManagementService } from './land-appraisal-management.service';
import { LandAppraisalController } from './land-appraisal.controller';

@Module({
  imports: [HttpModule],
  controllers: [LandAppraisalManagementController, LandAppraisalController],
  providers: [LandAppraisalManagementService],
})
export class LandAppraisalManagementModule {}
