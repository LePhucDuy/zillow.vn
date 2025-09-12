import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UploadedFiles,
  UseInterceptors,
  Query,
  UseGuards,
  BadRequestException,
} from '@nestjs/common';
import { ListingsService } from './listings.service';
import {
  CreateListingDto,
  CreateListingWithFilesDto,
} from './dto/request/create-listing.dto';
import { UpdateListingDto } from './dto/request/update-listing.dto';
import { ApiConsumes, ApiBody, ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AnyFilesInterceptor } from '@nestjs/platform-express';
import { PaginationResult } from '../shared/interface/pagination-result.interface';
import {
  ListingDetailResponseDto,
  ListingListResponseDto,
} from './dto/response/listing-response.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '@/core/decorator/user.decorator';
import { UserEntity } from '../users/entities/user.entity';
import { ListingStatus } from '@/shared/enums/listing-status.enum';
import { ListerType } from '@/shared/enums/lister-type.enum';
import { BrokerStatus } from '@/shared/enums/broker-status.enum';
import { ListingPaginateUserDto } from './dto/request/listing-paginate.dto';
import { Public } from '../shared/constant/meta-data';

@Controller({
  path: 'listings',
  version: '1',
})
@ApiBearerAuth()
@ApiTags('Listings')
@UseGuards(JwtAuthGuard)
export class ListingsController {
  constructor(private readonly listingsService: ListingsService) {}

  @Post()
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    type: CreateListingWithFilesDto,
  })
  @UseInterceptors(AnyFilesInterceptor())
  async create(
    @CurrentUser() user: UserEntity,
    @Body() createListingDto: CreateListingDto,
    @UploadedFiles() files: Array<Express.Multer.File>,
  ) {
    if (createListingDto.listerType === ListerType.BROKER) {
      if (!user.brokerStatus || user.brokerStatus !== BrokerStatus.APPROVED) {
        throw new BadRequestException(
          'Chỉ nhà môi giới đã được phê duyệt mới có thể tạo listing',
        );
      }
    }
    return this.listingsService.create(createListingDto, files, user);
  }

  @Get()
  @Public()
  async paginate(
    @Query() filters: ListingPaginateUserDto,
  ): Promise<PaginationResult<ListingListResponseDto>> {
    const { meta, result } = await this.listingsService.paginate(filters);
    return {
      result: ListingListResponseDto.fromEntities(result),
      meta,
    };
  }

  @Get('my-listings')
  async getMyListings(
    @CurrentUser() user: UserEntity,
    @Query() filters: ListingPaginateUserDto,
  ): Promise<PaginationResult<ListingListResponseDto>> {
    const { meta, result } = await this.listingsService.paginate(filters, user);
    return {
      result: ListingListResponseDto.fromEntities(result),
      meta,
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: number): Promise<ListingDetailResponseDto> {
    const entity = await this.listingsService.findListingById(id);
    return ListingDetailResponseDto.fromEntity(entity);
  }

  @Get('by-property/:slug')
  async getListingsByPropertySlug(
    @Param('slug') slug: string,
  ): Promise<ListingListResponseDto[]> {
    const result = await this.listingsService.findListingsBySlug(slug);
    return ListingListResponseDto.fromEntities(result);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateListingDto: UpdateListingDto,
    @CurrentUser() user: UserEntity,
  ) {
    return this.listingsService.update(+id, updateListingDto, user);
  }

  @Patch('mark-listing-finished/:id')
  approve(@Param('id') id: number) {
    return this.listingsService.updateStatus(id, ListingStatus.FINISHED);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.listingsService.remove(+id);
  }
}
