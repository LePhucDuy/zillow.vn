import { Module } from '@nestjs/common';
import { PropertiesService } from './properties.service';
import { PropertiesController } from './properties.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PropertyEntity } from './entities/property.entity';
import { ListingCategoryEntity } from '../listing-categories/entities/listing-category.entity';
import { PropertyValidator } from '@/modules/properties/helpers/property.validator';
import { PropertyTitleBuilder } from '@/modules/properties/helpers/property-title.builder';

@Module({
  imports: [TypeOrmModule.forFeature([PropertyEntity, ListingCategoryEntity])],
  controllers: [PropertiesController],
  providers: [PropertiesService, PropertyValidator, PropertyTitleBuilder],
  exports: [PropertiesService],
})
export class PropertiesModule {}
