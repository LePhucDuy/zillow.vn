import { HttpService } from '@nestjs/axios';
import {
  HttpException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { lastValueFrom } from 'rxjs';
import { BaseLandParcel } from './dto/response/base-land-parcel.dto';
import { Detail } from './dto/response/detail.dto';
import { Place } from './dto/response/place.dto';
import { Planning } from './dto/response/planning.dto';
import { PriceHistories } from './dto/response/price-histories.dto';

@Injectable()
export class VdtService {
  constructor(private readonly httpService: HttpService) {}

  private getApiKeyHeaders() {
    return {
      'x-api-key': process.env.GMAP_API_KEY || '',
    };
  }

  private readonly gisLayersBase = `${process.env.VDT_GIS_LAYER_URL}`;
  private readonly autoCompleteBase = `${process.env.VDT_AUTOCOMPLETE}`;
  private readonly placeBase = `${process.env.VDT_PLACE}`;

  private async get<T>(
    url: string,
    baseUrl: string = this.gisLayersBase,
    withoutSlash = false,
  ): Promise<T> {
    if (!baseUrl)
      throw new InternalServerErrorException('VDT Base URL not configured');
    try {
      const finalUrl = withoutSlash ? `${baseUrl}${url}` : `${baseUrl}/${url}`;
      console.log(finalUrl);
      const response = await lastValueFrom(
        this.httpService.get<T>(finalUrl, { headers: this.getApiKeyHeaders() }),
      );
      return response.data;
    } catch (error) {
      throw new HttpException(
        error.message || 'VDT API Error',
        error.response?.status || 500,
      );
    }
  }

  async findParcelByLocation(
    lat: number,
    lng: number,
  ): Promise<BaseLandParcel> {
    return this.get<BaseLandParcel>(`parcels/?lat=${lat}&lng=${lng}`);
  }

  async findParcelBySheetPlotNumber(
    plotNumber: string,
    sheetNumber: string,
    wardId?: number,
  ): Promise<BaseLandParcel> {
    const query = `parcels/?plot_number=${plotNumber}&sheet_number=${sheetNumber}${
      wardId ? `&ward_id=${wardId}` : ''
    }`;
    return this.get<BaseLandParcel>(query);
  }

  async findPlaceByLocation(lat: number, lng: number): Promise<Place> {
    return this.get<Place>(`latlon:${lat}:${lng}?lang=vi`, this.placeBase);
  }

  async findParcelById(parcelId: number): Promise<Detail> {
    return this.get<Detail>(`parcels/${parcelId}/detail`);
  }

  async findPlanningByParcelId(parcelId: number): Promise<Planning> {
    return this.get<Planning>(`planning/${parcelId}`);
  }

  async getAutoCompleteAddress(query: string): Promise<any> {
    const url = `?q=${encodeURIComponent(query)}&limit=5&lang=vi`;
    return this.get(url, this.autoCompleteBase, true);
  }

  async findParcelPriceHistoriesByWard(
    wardCode: string,
  ): Promise<PriceHistories> {
    return this.get<PriceHistories>(
      `parcels/price_history?ward_id=${wardCode}`,
    );
  }

  async findProvinces(): Promise<{ id: number; name: string }[]> {
    return this.get<{ id: number; name: string }[]>('adm_locations_34');
  }

  async findWards(provinceId: number): Promise<{ id: number; name: string }[]> {
    return this.get<{ id: number; name: string }[]>(
      `adm_locations_34?id=${provinceId}`,
    );
  }
}
