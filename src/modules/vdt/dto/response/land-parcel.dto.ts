import { BaseLandParcel } from './base-land-parcel.dto';
import { Detail } from './detail.dto';
import { Place } from './place.dto';
import { Planning } from './planning.dto';
import { PriceHistories } from './price-histories.dto';

export class LandParcel extends BaseLandParcel {
  place?: Place;
  planning?: Planning;
  detail?: Detail;
  priceHistories?: PriceHistories;
}
