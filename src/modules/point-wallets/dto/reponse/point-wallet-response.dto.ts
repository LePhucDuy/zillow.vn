import { Exclude, Expose } from 'class-transformer';

@Exclude()
export class PointWalletResponseDto {
  @Expose()
  id: string;
  @Expose()
  userId: string;
  @Expose()
  points: number;
}
