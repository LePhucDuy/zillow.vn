import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsNumber, IsBoolean, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { DetailGeometry } from './detail-geometry.dto';
import { DetailMSIGeom } from './detail-msi-geom.dto';

export class Detail {
  @ApiPropertyOptional({ example: 101 })
  @IsOptional()
  @IsNumber()
  id?: number;

  @ApiPropertyOptional({ example: 'T05' })
  @IsOptional()
  @IsString()
  sheet_number?: string;

  @ApiPropertyOptional({ example: 'A123' })
  @IsOptional()
  @IsString()
  plot_number?: string;

  @ApiPropertyOptional({ example: 123 })
  @IsOptional()
  @IsNumber()
  ward_gadm_id?: number;

  @ApiPropertyOptional({ example: 10.7769 })
  @IsOptional()
  @IsNumber()
  latitude?: number;

  @ApiPropertyOptional({ example: 106.7009 })
  @IsOptional()
  @IsNumber()
  longitude?: number;

  @ApiPropertyOptional({ example: 120.5 })
  @IsOptional()
  @IsNumber()
  area?: number;

  @ApiPropertyOptional({ example: 'ODT' })
  @IsOptional()
  @IsString()
  usage_code?: string;

  @ApiPropertyOptional({ type: () => DetailGeometry })
  @IsOptional()
  @ValidateNested()
  @Type(() => DetailGeometry)
  geometry?: DetailGeometry;

  // === Reference ===
  @ApiPropertyOptional()
  @IsOptional()
  cenhome_id?: any;

  @ApiPropertyOptional()
  @IsOptional()
  address_ref?: number;

  // === Names ===
  @ApiPropertyOptional({ example: 'Ben Nghe' })
  @IsOptional()
  @IsString()
  ward_name?: string;

  @ApiPropertyOptional({ example: 'District 1' })
  @IsOptional()
  @IsString()
  district_name?: string;

  @ApiPropertyOptional({ example: 'Ho Chi Minh City' })
  @IsOptional()
  @IsString()
  province_name?: string;

  @ApiPropertyOptional({ example: '36 Nguyen Hue Street' })
  @IsOptional()
  @IsString()
  place_address?: string;

  @ApiPropertyOptional()
  @IsOptional()
  district_gadm_id?: number;

  @ApiPropertyOptional()
  @IsOptional()
  province_gadm_id?: number;

  // === Legal Info ===
  @ApiPropertyOptional()
  @IsOptional()
  legal_prevent_info?: any;

  @ApiPropertyOptional()
  @IsOptional()
  legal_transaction_info?: any;

  // === Geometry / Plot details ===
  @ApiPropertyOptional()
  @IsOptional()
  plot_length?: any;

  @ApiPropertyOptional()
  @IsOptional()
  plot_shape?: any;

  // === Location attributes ===
  @ApiPropertyOptional()
  @IsOptional()
  location?: any;

  @ApiPropertyOptional()
  @IsOptional()
  location_1?: any;

  @ApiPropertyOptional()
  @IsOptional()
  location_2?: any;

  @ApiPropertyOptional()
  @IsOptional()
  id_location?: any;

  @ApiPropertyOptional()
  @IsOptional()
  id_location_2?: any;

  @ApiPropertyOptional()
  @IsOptional()
  id_location_3?: any;

  // === Frontage and road data ===
  @ApiPropertyOptional()
  @IsOptional()
  frontage_size?: any;

  @ApiPropertyOptional()
  @IsOptional()
  frontage_size_2?: any;

  @ApiPropertyOptional()
  @IsOptional()
  frontage_size_3?: any;

  @ApiPropertyOptional()
  @IsOptional()
  road_surface_width?: any;

  @ApiPropertyOptional()
  @IsOptional()
  front_road_width?: any;

  @ApiPropertyOptional()
  @IsOptional()
  smallest_alley_section?: any;

  @ApiPropertyOptional()
  @IsOptional()
  road_surface_width_2?: any;

  @ApiPropertyOptional()
  @IsOptional()
  road_surface_width_3?: any;

  // === Warning and Analysis ===
  @ApiPropertyOptional()
  @IsOptional()
  warning?: any;

  @ApiPropertyOptional()
  @IsOptional()
  price_warning?: any;

  // === Direction info ===
  @ApiPropertyOptional()
  @IsOptional()
  id_direction_of_land?: any;

  @ApiPropertyOptional()
  @IsOptional()
  id_direction_of_land_2?: any;

  @ApiPropertyOptional()
  @IsOptional()
  id_direction_of_land_3?: any;

  // === Flags ===
  @ApiPropertyOptional()
  @IsOptional()
  have_planning?: any;

  @ApiPropertyOptional()
  @IsOptional()
  have_price?: any;

  // === Land areas ===
  @ApiPropertyOptional()
  @IsOptional()
  land_area_odt?: any;

  @ApiPropertyOptional()
  @IsOptional()
  land_area_skc?: any;

  @ApiPropertyOptional()
  @IsOptional()
  land_area_tmd?: any;

  @ApiPropertyOptional()
  @IsOptional()
  land_area_nnp?: any;

  // === Construction ===
  @ApiPropertyOptional()
  @IsOptional()
  house_number?: any;

  @ApiPropertyOptional()
  @IsOptional()
  id_type_of_construction?: any;

  @ApiPropertyOptional()
  @IsOptional()
  id_construction_status?: any;

  @ApiPropertyOptional()
  @IsOptional()
  purpose_of_use?: any;

  @ApiPropertyOptional()
  @IsOptional()
  number_of_floors?: any;

  @ApiPropertyOptional()
  @IsOptional()
  number_of_floors_1?: any;

  @ApiPropertyOptional()
  @IsOptional()
  number_of_basements?: any;

  // === Images ===
  @ApiPropertyOptional()
  @IsOptional()
  url_image_frontal?: any;

  @ApiPropertyOptional()
  @IsOptional()
  facade_img_url?: any;

  @ApiPropertyOptional()
  @IsOptional()
  overall_img_url?: any;

  @ApiPropertyOptional()
  @IsOptional()
  planning_map_warning?: any;

  @ApiPropertyOptional()
  @IsOptional()
  front_path_image_url?: any;

  @ApiPropertyOptional()
  @IsOptional()
  other_image_url?: any;

  @ApiPropertyOptional()
  @IsOptional()
  floor_plan_image_url?: any;

  // === Measurements (QM) ===
  @ApiPropertyOptional()
  @IsOptional()
  qm_front_width?: any;

  @ApiPropertyOptional()
  @IsOptional()
  qm_road_width?: any;

  @ApiPropertyOptional()
  @IsOptional()
  qm_max_length?: any;

  @ApiPropertyOptional()
  @IsOptional()
  qm_total_land_area?: any;

  @ApiPropertyOptional()
  @IsOptional()
  qm_road_width_2?: any;

  @ApiPropertyOptional()
  @IsOptional()
  alley_description?: any;

  // === Roads ===
  @ApiPropertyOptional()
  @IsOptional()
  id_road_material?: any;

  @ApiPropertyOptional()
  @IsOptional()
  road_width?: any;

  // === Real estate details ===
  @ApiPropertyOptional()
  @IsOptional()
  realestate_dlngo?: any;

  @ApiPropertyOptional()
  @IsOptional()
  realestate_dlduan?: any;

  @ApiPropertyOptional()
  @IsOptional()
  realestate_dlduong?: any;

  @ApiPropertyOptional()
  @IsOptional()
  realestate_dlngachhem?: any;

  @ApiPropertyOptional()
  @IsOptional()
  street_fullname?: any;

  // === MSI (Mapillary or street imagery) ===
  @ApiPropertyOptional({ example: 'MSI_001' })
  @IsOptional()
  @IsString()
  msi_id?: string;

  @ApiPropertyOptional({ example: '2024-05-20T00:00:00Z' })
  @IsOptional()
  @IsString()
  msi_captured_at?: string;

  @ApiPropertyOptional({ example: 42.5 })
  @IsOptional()
  @IsNumber()
  msi_compass_angle?: number;

  @ApiPropertyOptional({ example: 'user_123' })
  @IsOptional()
  @IsString()
  msi_creator_id?: string;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  msi_is_pano?: boolean;

  @ApiPropertyOptional({ example: 'SEQ_001' })
  @IsOptional()
  @IsString()
  msi_sequence_id?: string;

  @ApiPropertyOptional({ example: 555 })
  @IsOptional()
  @IsNumber()
  msi_mvt_id?: number;

  @ApiPropertyOptional({ example: 'building' })
  @IsOptional()
  @IsString()
  msi_mvt_type?: string;

  @ApiPropertyOptional({ example: '2024-05-25T00:00:00Z' })
  @IsOptional()
  @IsString()
  msi_vdt_crawled_date?: string;

  @ApiPropertyOptional({ type: () => DetailMSIGeom })
  @IsOptional()
  @ValidateNested()
  @Type(() => DetailMSIGeom)
  msi_geom?: DetailMSIGeom;

  @ApiPropertyOptional({ example: 'ORG_123' })
  @IsOptional()
  @IsString()
  msi_organization_id?: string;
}
