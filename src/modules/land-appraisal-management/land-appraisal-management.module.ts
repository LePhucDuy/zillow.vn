import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { LandAppraisalManagementController } from './land-appraisal-management.controller';
import { LandAppraisalManagementService } from './land-appraisal-management.service';

@Module({
  imports: [HttpModule],
  controllers: [LandAppraisalManagementController],
  providers: [LandAppraisalManagementService],
})
export class LandAppraisalManagementModule {}
