import { forwardRef, Module } from '@nestjs/common';
import { PropertyOwnersService } from './property-owners.service';
import { PropertyOwnersController } from './property-owners.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PropertyOwnerEntity } from './entities/property-owner.entity';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([PropertyOwnerEntity]),
    forwardRef(() => UsersModule),
  ],
  controllers: [PropertyOwnersController],
  providers: [PropertyOwnersService],
  exports: [PropertyOwnersService],
})
export class PropertyOwnersModule {}
