import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { FavoritesService } from './favorites.service';
import { CurrentUser } from '@/core/decorator/user.decorator';
import { UserEntity } from '../users/entities/user.entity';
import { FavoriteResponseDto } from './dto/response/favorite-response.dto';
import { CreateFavoriteDto } from './dto/request/create-favorite.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller({
  path: 'favorites',
  version: '1',
})
@ApiBearerAuth()
@ApiTags('Favorites')
@UseGuards(JwtAuthGuard)
export class FavoritesController {
  constructor(private readonly favoritesService: FavoritesService) { }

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
