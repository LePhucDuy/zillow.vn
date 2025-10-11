import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { VdtController } from './vdt.controller';
import { VdtService } from './vdt.service';

@Module({
  imports: [HttpModule],
  controllers: [VdtController],
  providers: [VdtService],
})
export class VdtModule {}
