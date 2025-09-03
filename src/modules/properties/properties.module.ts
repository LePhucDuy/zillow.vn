import { Module } from '@nestjs/common';
import { PropertiesService } from './properties.service';
import { PropertiesController } from './properties.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PropertyEntity } from './entities/property.entity';
import { PropertyTypeEntity } from '../property-types/entities/property-type.entity';
import { PropertyValidator } from '@/modules/properties/helpers/property.validator';
import { PropertyTitleBuilder } from '@/modules/properties/helpers/property-title.builder';

@Module({
  imports: [TypeOrmModule.forFeature([PropertyEntity, PropertyTypeEntity])],
  controllers: [PropertiesController],
  providers: [PropertiesService, PropertyValidator, PropertyTitleBuilder],
  exports: [PropertiesService],
})
export class PropertiesModule {}
