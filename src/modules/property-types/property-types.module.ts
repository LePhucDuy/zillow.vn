import { Module } from '@nestjs/common';
import { PropertyTypeService } from './property-types.service';
import { PropertyTypeController } from './property-types.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PropertyTypeEntity } from './entities/property-type.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PropertyTypeEntity])],
  controllers: [PropertyTypeController],
  providers: [PropertyTypeService],
})
export class PropertyTypeModule {}
