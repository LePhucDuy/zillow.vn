import { PlaceAdmin } from './place-admin.dto';
import { PlaceStreet } from './place-street.dto';

export class Place {
  id?: string;
  name?: string;
  label?: string;
  housenumber?: string;
  street?: PlaceStreet;
  postcode?: string;
  vpostcode?: string;
  admins?: PlaceAdmin[];
  admin?: any;
  country_code?: string;
}
