import { CurrentUser } from '@/core/decorator/user.decorator';
import { BrokerStatus } from '@/shared/enums/broker-status.enum';
import { ListerType } from '@/shared/enums/lister-type.enum';
import { ListingStatus } from '@/shared/enums/listing-status.enum';
import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Req,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { AnyFilesInterceptor } from '@nestjs/platform-express';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import type { Request } from 'express';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PropertyInformationQueryDto } from '../properties/dto/request/property-information-query.dto';
import { Public } from '../shared/constant/meta-data';
import { PaginationResult } from '../shared/interface/pagination-result.interface';
import { UserEntity } from '../users/entities/user.entity';
import {
  CreateListingDto,
  CreateListingWithFilesDto,
} from './dto/request/create-listing.dto';
import { ListingsAnalyticsPriceDto } from './dto/request/listing-analytics-price.dto';
import {
  ListingPaginateUserDto,
  ListingPaginateWithUserId,
} from './dto/request/listing-paginate.dto';
import {
  UpdateListingDto,
  UpdateListingWithFilesDto,
} from './dto/request/update-listing.dto';
import { ListingAnalyticsPriceResponseDto } from './dto/response/listing-analytics-price-response.dto';
import {
  ListingBrokerResponseDto,
  ListingDetailResponseDto,
  ListingHistoryResponseDto,
  ListingListResponseDto,
  PublicListingDetailResponseDto,
} from './dto/response/listing-response.dto';
import { ListingsAnalyticsService } from './listings-analytics.service';
import { ListingsService } from './listings.service';

@Controller({
  path: 'listings',
  version: '1',
})
@ApiBearerAuth()
@ApiTags('Listings')
@UseGuards(JwtAuthGuard)
export class ListingsController {
  constructor(
    private readonly listingsService: ListingsService,
    private readonly listingsAnalyticsService: ListingsAnalyticsService,
  ) {}

  @Post()
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    type: CreateListingWithFilesDto,
  })
  @UseInterceptors(AnyFilesInterceptor())
  async create(
    @CurrentUser() user: UserEntity,
    @Body() createListingDto: CreateListingDto,
    @Req() req: Request,
    @UploadedFiles() files: Array<Express.Multer.File>,
  ) {
    // Extract specific files by fieldname
    const authorizationDocument = files?.find(
      (f) => f.fieldname === 'authorizationDocument',
    );
    const legalDocument = files?.find((f) => f.fieldname === 'legalDocument');
    const featuredMedia = files?.find((f) => f.fieldname === 'featuredMedia');
    const otherFiles = files?.filter(
      (f) =>
        f.fieldname !== 'authorizationDocument' &&
        f.fieldname !== 'legalDocument',
    );

    if (createListingDto.listerType === ListerType.BROKER) {
      if (!user.brokerStatus || user.brokerStatus !== BrokerStatus.APPROVED) {
        throw new BadRequestException(
          'Chỉ nhà môi giới đã được phê duyệt mới có thể tạo listing',
        );
      }
    }

    let rawListingData: any;
    try {
      rawListingData = req.body.listing
        ? JSON.parse(req.body.listing)
        : createListingDto;
    } catch {
      rawListingData = createListingDto;
    }

    return this.listingsService.create(
      user,
      createListingDto,
      otherFiles,
      authorizationDocument,
      legalDocument,
      featuredMedia,
      rawListingData,
    );
  }

  @Get()
  @Public()
  async paginate(
    @Query() filters: ListingPaginateUserDto,
  ): Promise<PaginationResult<ListingListResponseDto>> {
    const { meta, result } =
      await this.listingsService.paginatePublicListing(filters);
    return {
      result: ListingListResponseDto.fromEntities(result),
      meta,
    };
  }
  @Get('listings-price-analysis')
  @Public()
  async listingsPriceAnalysis(
    @Query() filter: ListingsAnalyticsPriceDto,
  ): Promise<ListingAnalyticsPriceResponseDto> {
    return await this.listingsAnalyticsService.getListingsPriceAnalysis(filter);
  }

  @Get('my-listings')
  async getMyListings(
    @CurrentUser() user: UserEntity,
    @Query() filters: ListingPaginateWithUserId,
  ): Promise<PaginationResult<ListingListResponseDto>> {
    filters.userId = user.id;
    const { meta, result } = await this.listingsService.paginate(filters);
    return {
      result: ListingListResponseDto.fromEntities(result),
      meta,
    };
  }

  @Get('by-property-information')
  @Public()
  async getListingsByPropertyInformation(
    @Query() propertyInformationDto: PropertyInformationQueryDto,
  ): Promise<ListingListResponseDto> {
    const result =
      await this.listingsService.findFeatureListingByPropertyInformation(
        propertyInformationDto,
      );
    return ListingListResponseDto.fromEntity(result);
  }

  @Get('by-user/:userId')
  @Public()
  async paginateListingBroker(
    @Query() filters: ListingPaginateWithUserId,
    @Param('userId') userId: number,
  ): Promise<PaginationResult<ListingBrokerResponseDto>> {
    filters.userId = userId;
    const { meta, result } =
      await this.listingsService.paginatePublicListing(filters);
    return {
      result: ListingBrokerResponseDto.fromEntities(result),
      meta,
    };
  }

  @Get(':id')
  @Public()
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @Query('relations') relations?: string[],
  ): Promise<PublicListingDetailResponseDto> {
    const entity = await this.listingsService.findListingById(
      id,
      relations ?? [],
    );
    return PublicListingDetailResponseDto.fromEntity(entity);
  }

  @Get('by-property/:slug')
  @Public()
  async getListingsByPropertySlug(
    @Param('slug') slug: string,
  ): Promise<ListingDetailResponseDto[]> {
    const result = await this.listingsService.findListingsBySlug(slug);
    return ListingDetailResponseDto.fromEntities(result);
  }

  @Get('listing-history/:slug')
  @Public()
  async getListingHistory(
    @Param('slug') slug: string,
  ): Promise<ListingHistoryResponseDto[]> {
    const listings = await this.listingsService.findListingsBySlug(slug);
    return ListingHistoryResponseDto.fromEntities(listings);
  }

  @Patch(':id')
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    type: UpdateListingWithFilesDto,
  })
  @UseInterceptors(AnyFilesInterceptor())
  async update(
    @Param('id') id: string,
    @Body() updateListingDto: UpdateListingDto,
    @CurrentUser() user: UserEntity,
    @Req() req: Request,
    @UploadedFiles() files: Array<Express.Multer.File>,
  ) {
    // Extract specific files by fieldname
    const authorizationDocument = files?.find(
      (f) => f.fieldname === 'authorizationDocument',
    );
    const legalDocument = files?.find((f) => f.fieldname === 'legalDocument');
    const featuredMedia = files?.find((f) => f.fieldname === 'featuredMedia');

    const otherFiles = files?.filter(
      (f) =>
        f.fieldname !== 'authorizationDocument' &&
        f.fieldname !== 'legalDocument',
    );
    let rawListingData: any;
    try {
      rawListingData = req.body.listing
        ? JSON.parse(req.body.listing)
        : updateListingDto;
    } catch {
      rawListingData = updateListingDto;
    }
    return this.listingsService.update(
      +id,
      updateListingDto,
      user,
      otherFiles,
      authorizationDocument,
      legalDocument,
      featuredMedia,
      rawListingData,
    );
  }

  @Patch('mark-listing-finished/:id')
  finished(@Param('id') id: number) {
    return this.listingsService.updateStatus(id, ListingStatus.FINISHED);
  }

  @Patch('mark-listing-canceled/:id')
  cancel(@Param('id') id: number) {
    return this.listingsService.updateStatus(id, ListingStatus.CANCELED);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.listingsService.remove(+id);
  }

  @Get('related/:provinceCode')
  @Public()
  @ApiQuery({ name: 'lat', required: false, type: Number })
  @ApiQuery({ name: 'lng', required: false, type: Number })
  @ApiQuery({ name: 'categoryId', required: false, type: Number })
  async getRelatedListing(
    @Param('provinceCode') provinceCode: string,
    @Query('lat') lat?: string,
    @Query('lng') lng?: string,
    @Query('categoryId') categoryId?: string,
  ): Promise<ListingListResponseDto[]> {
    const latNum = lat ? parseFloat(lat) : undefined;
    const lngNum = lng ? parseFloat(lng) : undefined;
    const categoryIdNum = categoryId ? parseInt(categoryId) : undefined;

    const results = await this.listingsService.getRelatedListing(
      provinceCode,
      latNum,
      lngNum,
      categoryIdNum,
    );
    return ListingListResponseDto.fromEntities(results);
  }

  @Get('by-broker/:brokerId/:propertyId')
  @Public()
  async getListingByBrokerAndProperty(
    @Param('brokerId') brokerId: number,
    @Param('propertyId') propertyId: number,
  ): Promise<ListingDetailResponseDto> {
    const entity = await this.listingsService.getListingByBroker(
      brokerId,
      propertyId,
    );
    return ListingDetailResponseDto.fromEntity(entity);
  }

  @Get('by-owner/:cccd')
  @Public()
  async getListingByOwner(
    @Param('cccd') cccd: string,
  ): Promise<ListingDetailResponseDto> {
    const entity = await this.listingsService.findOneByOwner(cccd);
    return ListingDetailResponseDto.fromEntity(entity);
  }
}
