import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PropertiesModule } from '../properties/properties.module';
import { ListingsModule } from '../listings/listings.module';
import { BrokerFavoritesService } from './broker-favorites.service';
import { BrokerFavoriteEntity } from './entities/broker-favorite.entity';
import { BrokerFavoritesController } from './broker-favorites.controller';
import { BrokersModule } from '../brokers/brokers.module';

@Module({
  imports: [TypeOrmModule.forFeature([BrokerFavoriteEntity]), BrokersModule],
  controllers: [BrokerFavoritesController],
  providers: [BrokerFavoritesService],
  exports: [BrokerFavoritesService],
})
export class BrokerFavoritesModule {}
