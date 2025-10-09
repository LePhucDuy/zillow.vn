export class CountUserResponseDto {
  allTotal: number;
  pending: number;
  monthDetail: {
    month: number;
    monthTotal: number;
  }[];
}
