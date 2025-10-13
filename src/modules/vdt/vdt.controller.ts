import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { ApiParam } from '@nestjs/swagger';
import { AutocompleteQueryDto } from './dto/request/autocomplete-query.dto';
import { LocationQueryDto } from './dto/request/location-query.dto';
import { PriceHistoryQueryDto } from './dto/request/price-history-query.dto';
import { SheetPlotQueryDto } from './dto/request/sheet-plot-query.dto';
import { VdtService } from './vdt.service';
import { Public } from '../shared/constant/meta-data';

@Controller('vdt')
export class VdtController {
  constructor(private readonly vdtService: VdtService) {}

  @Public()
  @Get('parcels/location')
  async findParcelByLocation(@Query() query: LocationQueryDto) {
    return await this.vdtService.findParcelByLocation(query.lat, query.lng);
  }

  @Public()
  @Get('parcels/sheet-plot')
  async findParcelBySheetPlotNumber(@Query() query: SheetPlotQueryDto) {
    return await this.vdtService.findParcelBySheetPlotNumber(
      query.plotNumber,
      query.sheetNumber,
      query.wardId,
    );
  }

  @Public()
  @Get('place/location')
  async findPlaceByLocation(@Query() query: LocationQueryDto) {
    return await this.vdtService.findPlaceByLocation(query.lat, query.lng);
  }

  @Public()
  @ApiParam({
    name: 'id',
    example: 1002529753,
    description: 'Unique ID of the parcel',
  })
  @Get('parcels/:id')
  async findParcelById(@Param('id', ParseIntPipe) parcelId: number) {
    return await this.vdtService.findParcelById(parcelId);
  }

  @Public()
  @ApiParam({
    name: 'parcelId',
    example: 1002529753,
    description: 'Unique ID of the parcel',
  })
  @Get('planning/:parcelId')
  async findPlanningByParcelId(
    @Param('parcelId', ParseIntPipe) parcelId: number,
  ) {
    return await this.vdtService.findPlanningByParcelId(parcelId);
  }

  @Public()
  @Get('autocomplete')
  async getAutoCompleteAddress(@Query() query: AutocompleteQueryDto) {
    return await this.vdtService.getAutoCompleteAddress(query.q);
  }

  @Public()
  @Get('price-history')
  async findParcelPriceHistoriesByWard(@Query() query: PriceHistoryQueryDto) {
    return await this.vdtService.findParcelPriceHistoriesByWard(query.wardCode);
  }

  @Public()
  @Get('provinces')
  async findProvinces() {
    return await this.vdtService.findProvinces();
  }

  @Public()
  @ApiParam({
    name: 'provinceId',
    example: 2000079,
    description: 'Unique ID of the province',
  })
  @Get('wards/:provinceId')
  async findWards(@Param('provinceId', ParseIntPipe) provinceId: number) {
    return await this.vdtService.findWards(provinceId);
  }
}
