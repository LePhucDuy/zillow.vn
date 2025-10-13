export class ListingAnalyticsPriceResponseDto {
  year: number;
  monthDetail: {
    month: number;
    avgPrice: number;
  }[];
}
