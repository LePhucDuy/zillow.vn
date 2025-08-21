import { Module } from '@nestjs/common';
import { PropertyOwnersService } from './property-owners.service';
import { PropertyOwnersController } from './property-owners.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PropertyOwnerEntity } from './entities/property-owner.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PropertyOwnerEntity])],
  controllers: [PropertyOwnersController],
  providers: [PropertyOwnersService],
  exports: [PropertyOwnersService],
})
export class PropertyOwnersModule {}
