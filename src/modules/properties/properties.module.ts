import { Module } from '@nestjs/common';
import { PropertiesService } from './properties.service';
import { PropertiesController } from './properties.controller';
import { PropertiesAdminController } from './properties.admin.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PropertyEntity } from './entities/property.entity';
import { PropertyTypeEntity } from '../property-types/entities/property-type.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PropertyEntity, PropertyTypeEntity])],
  controllers: [PropertiesController, PropertiesAdminController],
  providers: [PropertiesService],
  exports: [PropertiesService],
})
export class PropertiesModule {}
