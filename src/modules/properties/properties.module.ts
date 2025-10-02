import { PropertyValidator } from '@/modules/properties/helpers/property.validator';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ListingCategoryEntity } from '../listing-categories/entities/listing-category.entity';
import { PropertyEntity } from './entities/property.entity';
import { PropertiesAdminController } from './properties-admin.controller';
import { PropertiesController } from './properties.controller';
import { PropertiesService } from './properties.service';

@Module({
  imports: [TypeOrmModule.forFeature([PropertyEntity, ListingCategoryEntity])],
  controllers: [PropertiesController, PropertiesAdminController],
  providers: [PropertiesService, PropertyValidator],
  exports: [PropertiesService],
})
export class PropertiesModule {}
