import { CurrentUser } from '@/core/decorator/user.decorator';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { FiltersBrokerPaginateDto } from '../brokers/dto/request/filter-broker.dto';
import { PaginationResult } from '../shared/interface/pagination-result.interface';
import { UserEntity } from '../users/entities/user.entity';
import { BrokerFavoritesService } from './broker-favorites.service';
import { CreateBrokerFavoriteDto } from './dto/request/create-broker-favorite.dto';
import {
  BrokerFavoriteResponseDto,
  BrokerFavoriteSimpleResponseDto,
} from './dto/response/favorite-response.dto';

@Controller({
  path: 'broker-favorites',
  version: '1',
})
@ApiBearerAuth()
@ApiTags('Broker Favorites')
@UseGuards(JwtAuthGuard)
export class BrokerFavoritesController {
  constructor(
    private readonly brokerFavoritesService: BrokerFavoritesService,
  ) {}

  @Post()
  async add(
    @CurrentUser() user: UserEntity,
    @Body() dto: CreateBrokerFavoriteDto,
  ): Promise<BrokerFavoriteResponseDto> {
    await this.brokerFavoritesService.addToFavorites(user, dto);
    return { success: true };
  }

  @Delete(':brokerId')
  async remove(
    @CurrentUser() user: UserEntity,
    @Param('brokerId', ParseIntPipe) brokerId: number,
  ) {
    await this.brokerFavoritesService.removeFromFavorites(user, brokerId);
    return { success: true };
  }

  @Get()
  async list(
    @CurrentUser() user: UserEntity,
    @Query() filter: FiltersBrokerPaginateDto,
  ): Promise<PaginationResult<BrokerFavoriteSimpleResponseDto>> {
    const { meta, result } = await this.brokerFavoritesService.listFavorites(
      user.id,
      filter,
    );
    return {
      result: BrokerFavoriteSimpleResponseDto.fromEntities(result),
      meta,
    };
  }
}
