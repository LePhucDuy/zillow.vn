import { PointTransactionTypeEnum } from '@/shared/enums/point-trasaction-typ.enum';

export class CreatePointTransactionDto {
  pointWalletId: number;
  sourceUserId?: number;
  serviceFeeId?: number;
  pointsChanged: number;
  type: PointTransactionTypeEnum;
  description?: string;
}
