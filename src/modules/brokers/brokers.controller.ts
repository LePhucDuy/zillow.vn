import { CurrentUser } from '@/core/decorator/user.decorator';
import { BrokerStatus } from '@/shared/enums/broker-status.enum';
import { BrokerType } from '@/shared/enums/broker-type.enum';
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
  Put,
  Query,
  Req,
  UploadedFile,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { AnyFilesInterceptor, FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Public } from '../shared/constant/meta-data';
import { PaginationResult } from '../shared/interface/pagination-result.interface';
import { UserBrokerResponseDto } from '../users/dto/response/user-response.dto';
import { UserEntity } from '../users/entities/user.entity';
import { BrokersService } from './brokers.service';
import {
  CreateBrokerDto,
  CreateBrokerWithFilesDto,
} from './dto/request/create-broker.dto';
import { FiltersBrokerPaginateDto } from './dto/request/filter-broker.dto';
import { UpdateBrokerRatingDto } from './dto/request/update-broker-rating-dto';
import { UpdateBrokerDto } from './dto/request/update-broker.dto';
import {
  BrokerDetailResponseDto,
  BrokerListResponseDto,
} from './dto/response/broker-response.dto';

@Controller({
  path: 'brokers',
  version: '1',
})
@ApiBearerAuth()
@ApiTags('Brokers')
@UseGuards(JwtAuthGuard)
export class BrokersController {
  constructor(private readonly brokersService: BrokersService) {}

  @Post()
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    type: CreateBrokerWithFilesDto,
  })
  @UseInterceptors(AnyFilesInterceptor())
  async create(
    @CurrentUser() user: UserEntity,
    @Body() body: CreateBrokerDto,
    @UploadedFiles() files: Array<Express.Multer.File>,
  ) {
    if (user.brokerStatus !== BrokerStatus.NOT_REGISTERED) {
      throw new BadRequestException('Người dùng đã đăng ký làm môi giới');
    }

    if (body.brokerType === BrokerType.INDIVIDUAL) {
      return await this.brokersService.createIndividual(user, body, files);
    }

    return this.brokersService.createEnterPrise(user, body, files);
  }

  @Post('upload-certificates')
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(AnyFilesInterceptor())
  async uploadCertificates(
    @CurrentUser() user: UserEntity,
    @Body() body: UpdateBrokerDto,
    @UploadedFiles() files: Array<Express.Multer.File>,
  ) {
    return this.brokersService.uploadCertificates(user.id, body, files);
  }

  @Patch('update')
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(AnyFilesInterceptor())
  async updateBroker(
    @UploadedFiles() files: Array<Express.Multer.File>,
    @CurrentUser() user?: UserEntity,
    @Body() body?: UpdateBrokerDto,
  ) {
    const banner = files?.find((f) => f.fieldname === 'banner');
    return this.brokersService.updateBroker(user?.id!, body!, banner);
  }

  @Get()
  @Public()
  async paginate(
    @Query() filter: FiltersBrokerPaginateDto,
  ): Promise<PaginationResult<BrokerListResponseDto>> {
    const { meta, result } =
      await this.brokersService.paginatePublicBrokers(filter);
    return {
      result: BrokerListResponseDto.fromEntities(result),
      meta,
    };
  }

  @Get('by-property/:propertyId')
  @Public()
  async getBrokersUploadListingsByPropertyId(
    @Param('propertyId', ParseIntPipe) propertyId: number,
  ): Promise<UserBrokerResponseDto[]> {
    const brokers =
      await this.brokersService.getBrokersUploadListingsByPropertyId(
        propertyId,
      );
    return UserBrokerResponseDto.fromEntities(brokers);
  }

  @Get('by-slug/:slug')
  @Public()
  async findOneBySlug(
    @Param('slug') slug: string,
  ): Promise<BrokerDetailResponseDto> {
    const broker = await this.brokersService.findOneBySlug(slug);
    return BrokerDetailResponseDto.fromEntity(broker);
  }

  @Get('by-user')
  async findOneByUser(
    @CurrentUser() user: UserEntity,
  ): Promise<BrokerDetailResponseDto> {
    const broker = await this.brokersService.findOneByUserId(user.id);
    return BrokerDetailResponseDto.fromEntity(broker);
  }

  @Patch(':id/public')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        isPublic: { type: 'boolean', example: true },
      },
    },
  })
  async markIsPublic(
    @Param('id', ParseIntPipe) id: number,
    @Body('isPublic') isPublic: boolean,
  ) {
    return this.brokersService.markIsPublic(id, isPublic);
  }

  @Get(':id')
  async findOne(@Param('id') id: number) {
    return await this.brokersService.findOne({ where: { id } });
  }

  @Patch(':id/rating')
  async updateRating(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBrokerRatingDto,
  ) {
    return await this.brokersService.updateBrokerRating(id, dto.rating);
  }

  @Post('initial-broker-profile')
  @Public()
  async initializeMissingProfiles() {
    return await this.brokersService.initializeMissingProfiles();
  }
}
