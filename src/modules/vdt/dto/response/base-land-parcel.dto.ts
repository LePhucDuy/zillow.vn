import { LandGeometry } from './land-geometry.dto';

export class BaseLandParcel {
  id?: number;  
  sheet_number?: string;
  plot_number?: string;
  geometry?: LandGeometry;
  area?: number;
  latitude?: number;
  longitude?: number;
  usage_code?: string;
  address?: string;
  ward_name?: string;
  district_name?: string;
  province_name?: string;
  ward_id?: number;
  district_id?: number;
  province_id?: number;
}
