import { CurrentUser } from '@/core/decorator/user.decorator';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UserEntity } from '../users/entities/user.entity';
import { CreateFavoriteDto } from './dto/request/create-favorite.dto';
import { FavoriteResponseDto } from './dto/response/favorite-response.dto';
import { FavoritesService } from './favorites.service';

@Controller({
  path: 'favorites',
  version: '1',
})
@ApiBearerAuth()
@ApiTags('Favorites')
@UseGuards(JwtAuthGuard)
export class FavoritesController {
  constructor(private readonly favoritesService: FavoritesService) {}

  @Post()
  async add(
    @CurrentUser() user: UserEntity,
    @Body() dto: CreateFavoriteDto,
  ): Promise<FavoriteResponseDto> {
    const fav = await this.favoritesService.addToFavorites(user, dto);
    return FavoriteResponseDto.fromEntity(fav);
  }

  @Delete(':propertyId')
  async remove(
    @CurrentUser() user: UserEntity,
    @Param('propertyId', ParseIntPipe) propertyId: number,
  ) {
    await this.favoritesService.removeFromFavorites(user, propertyId);
    return { success: true };
  }

  @Get()
  async list(@CurrentUser() user: UserEntity): Promise<FavoriteResponseDto[]> {
    const favs = await this.favoritesService.listFavorites(user);
    return FavoriteResponseDto.fromEntities(favs);
  }
}
