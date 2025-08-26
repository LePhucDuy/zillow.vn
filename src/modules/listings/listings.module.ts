import { forwardRef, Module } from '@nestjs/common';
import { ListingsService } from './listings.service';
import { ListingsController } from './listings.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ListingEntity } from './entities/listing.entity';
import { PropertiesModule } from '../properties/properties.module';
import { ListingMediaModule } from '../listing-media/listing-media.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([ListingEntity]),
    PropertiesModule,
    forwardRef(() => ListingMediaModule),
  ],
  controllers: [ListingsController],
  providers: [ListingsService],
  exports: [ListingsService],
})
export class ListingsModule {}
