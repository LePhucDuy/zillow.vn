import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { ApiParam } from '@nestjs/swagger';
import { AutocompleteQueryDto } from './dto/request/autocomplete-query.dto';
import { LocationQueryDto } from './dto/request/location-query.dto';
import { PriceHistoryQueryDto } from './dto/request/price-history-query.dto';
import { SheetPlotQueryDto } from './dto/request/sheet-plot-query.dto';
import { VdtService } from './vdt.service';

@Controller('vdt')
export class VdtController {
  constructor(private readonly vdtService: VdtService) {}

  @Get('parcels/location')
  async findParcelByLocation(@Query() query: LocationQueryDto) {
    return this.vdtService.findParcelByLocation(query.lat, query.lng);
  }

  @Get('parcels/sheet-plot')
  async findParcelBySheetPlotNumber(@Query() query: SheetPlotQueryDto) {
    return this.vdtService.findParcelBySheetPlotNumber(
      query.plotNumber,
      query.sheetNumber,
      query.wardId,
    );
  }

  @Get('place/location')
  async findPlaceByLocation(@Query() query: LocationQueryDto) {
    return this.vdtService.findPlaceByLocation(query.lat, query.lng);
  }

  @ApiParam({
    name: 'id',
    example: 1002529753,
    description: 'Unique ID of the parcel',
  })
  @Get('parcels/:id')
  async findParcelById(@Param('id', ParseIntPipe) parcelId: number) {
    return this.vdtService.findParcelById(parcelId);
  }

  @ApiParam({
    name: 'parcelId',
    example: 1002529753,
    description: 'Unique ID of the parcel',
  })
  @Get('planning/:parcelId')
  async findPlanningByParcelId(
    @Param('parcelId', ParseIntPipe) parcelId: number,
  ) {
    return this.vdtService.findPlanningByParcelId(parcelId);
  }

  @Get('autocomplete')
  async getAutoCompleteAddress(@Query() query: AutocompleteQueryDto) {
    return this.vdtService.getAutoCompleteAddress(query.q);
  }

  @Get('price-history')
  async findParcelPriceHistoriesByWard(@Query() query: PriceHistoryQueryDto) {
    return this.vdtService.findParcelPriceHistoriesByWard(query.wardCode);
  }

  @Get('provinces')
  async findProvinces() {
    return this.vdtService.findProvinces();
  }

  @ApiParam({
    name: 'provinceId',
    example: 2000079,
    description: 'Unique ID of the province',
  })
  @Get('wards/:provinceId')
  async findWards(@Param('provinceId', ParseIntPipe) provinceId: number) {
    return this.vdtService.findWards(provinceId);
  }
}
