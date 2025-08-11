import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Type } from 'class-transformer';
import { ProvinceEntity } from './entities/province.entity';
import { WardEntity } from './entities/ward.entity';
import { GeographyController } from './geography.controller';
import { GeographyService } from './geography.service';

@Module({
  imports: [TypeOrmModule.forFeature([ProvinceEntity, WardEntity])],
  controllers: [GeographyController],
  providers: [GeographyService],
})
export class GeographyModule {}
