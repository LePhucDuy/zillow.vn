import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ServiceFeeEntity } from './entities/service-fee.entity';
import { ServiceFeesController } from './service-fees.controller';
import { ServiceFeesService } from './service-fees.service';

@Module({
  imports: [TypeOrmModule.forFeature([ServiceFeeEntity])],
  controllers: [ServiceFeesController],
  providers: [ServiceFeesService],
  exports: [ServiceFeesService, TypeOrmModule],
})
export class ServiceFeesModule {}
