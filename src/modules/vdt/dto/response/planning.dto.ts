import { PlanningDSTTDoan } from './planning-dsttdoan.dto';
import { PlanningLoGioi } from './planning-lo-gioi.dto';
import { PlanningQHPK } from './planning-qhpk.dto';

export class Planning {
  landlot_id?: any;
  parcel_id?: number;
  qhpk?: PlanningQHPK[];
  lo_gioi?: PlanningLoGioi[];
  general?: any;
  ds_ttdoan?: PlanningDSTTDoan[];
}
