import { DetailGeometry } from './detail-geometry.dto';
import { DetailMSIGeom } from './detail-msi-geom.dto';

export class Detail {
  id?: number;

  sheet_number?: string;

  plot_number?: string;

  ward_gadm_id?: number;

  latitude?: number;

  longitude?: number;

  area?: number;

  usage_code?: string;

  geometry?: DetailGeometry;

  // === Reference ===
  cenhome_id?: any;

  address_ref?: number;

  // === Names ===
  ward_name?: string;

  district_name?: string;

  province_name?: string;

  place_address?: string;

  district_gadm_id?: number;

  province_gadm_id?: number;

  // === Legal Info ===
  legal_prevent_info?: any;

  legal_transaction_info?: any;

  // === Geometry / Plot details ===
  plot_length?: any;

  plot_shape?: any;

  // === Location attributes ===
  location?: any;

  location_1?: any;

  location_2?: any;

  id_location?: any;

  id_location_2?: any;

  id_location_3?: any;

  // === Frontage and road data ===
  frontage_size?: any;

  frontage_size_2?: any;

  frontage_size_3?: any;

  road_surface_width?: any;

  front_road_width?: any;

  smallest_alley_section?: any;

  road_surface_width_2?: any;

  road_surface_width_3?: any;

  // === Warning and Analysis ===
  warning?: any;

  price_warning?: any;

  id_direction_of_land?: any;

  id_direction_of_land_2?: any;

  id_direction_of_land_3?: any;

  // === Flags ===
  have_planning?: any;

  have_price?: any;

  // === Land areas ===
  land_area_odt?: any;

  land_area_skc?: any;

  land_area_tmd?: any;

  land_area_nnp?: any;

  // === Construction ===
  house_number?: any;

  id_type_of_construction?: any;

  id_construction_status?: any;

  purpose_of_use?: any;

  number_of_floors?: any;

  number_of_floors_1?: any;

  number_of_basements?: any;

  // === Images ===
  url_image_frontal?: any;

  facade_img_url?: any;

  overall_img_url?: any;

  planning_map_warning?: any;

  front_path_image_url?: any;

  other_image_url?: any;

  floor_plan_image_url?: any;

  // === Measurements (QM) ===
  qm_front_width?: any;

  qm_road_width?: any;

  qm_max_length?: any;

  qm_total_land_area?: any;

  qm_road_width_2?: any;

  alley_description?: any;

  // === Roads ===
  id_road_material?: any;

  road_width?: any;

  // === Real estate details ===
  realestate_dlngo?: any;

  realestate_dlduan?: any;

  realestate_dlduong?: any;

  realestate_dlngachhem?: any;

  street_fullname?: any;

  // === MSI (Mapillary or street imagery) ===
  msi_id?: string;

  msi_captured_at?: string;

  msi_compass_angle?: number;

  msi_creator_id?: string;

  msi_is_pano?: boolean;

  msi_sequence_id?: string;

  msi_mvt_id?: number;

  msi_mvt_type?: string;

  msi_vdt_crawled_date?: string;

  msi_geom?: DetailMSIGeom;

  msi_organization_id?: string;
}
