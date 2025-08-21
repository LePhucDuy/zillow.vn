import { Module } from '@nestjs/common';
import { PropertyOwnersService } from './property-owners.service';
import { PropertyOwnersController } from './property-owners.controller';

@Module({
  controllers: [PropertyOwnersController],
  providers: [PropertyOwnersService],
})
export class PropertyOwnersModule {}
