import { DetailGeometryCRS } from './detail-geometry-crs.dto';

export class DetailGeometry {
  type?: string;
  crs?: DetailGeometryCRS;
  coordinates?: number[][][][];
}
