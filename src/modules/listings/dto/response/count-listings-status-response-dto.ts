export class CountListingsStatusResponseDto {
  allTotal: number;
  monthDetail: {
    month: number;
    pending: number;
    approved: number;
    rejected: number;
    monthTotal: number;
  }[];
}
