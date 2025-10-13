import { PriceHistoryItem } from './price-history-item.dto';

export class PriceHistories {
  full_name?: string;
  ward_id?: number;
  sale_price_histories?: PriceHistoryItem[];
  rent_price_histories?: PriceHistoryItem[];
}
