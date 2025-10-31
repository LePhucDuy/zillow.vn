import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GisProvinceEntity } from './entities/gis-province.entity';
import { GisWardEntity } from './entities/gis-ward.entity';
import { ProvinceEntity } from './entities/province.entity';
import { WardEntity } from './entities/ward.entity';
import { GeographyController } from './geography.controller';
import { GeographyService } from './geography.service';
import { GisGeographyService } from './gis-geography.service';
import { GisGeographyController } from './gis-geography.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ProvinceEntity,
      WardEntity,
      GisProvinceEntity,
      GisWardEntity,
    ]),
  ],
  controllers: [GeographyController, GisGeographyController],
  providers: [GeographyService, GisGeographyService],
})
export class GeographyModule {}
