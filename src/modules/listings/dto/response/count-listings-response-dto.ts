export class CountListingsResponseDto {
  allTotal: number;
  monthDetail: {
    month: number;
    pending: number;
    approved: number;
    rejected: number;
    monthTotal: number;
  }[];
}
