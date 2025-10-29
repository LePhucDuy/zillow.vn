import { IsBoolean, IsNotEmpty, IsNumber, IsOptional } from 'class-validator';

export class CreateServiceFeeDto {
  @IsNotEmpty()
  serviceName: string;

  @IsNotEmpty()
  serviceCode: string;

  @IsNotEmpty()
  @IsNumber()
  feeAmount: number;

  @IsNotEmpty()
  @IsNumber()
  feePoints: number;

  @IsNotEmpty()
  @IsNumber()
  referralPoints: number;

  @IsNotEmpty()
  @IsBoolean()
  isActive: boolean;

  @IsOptional()
  description?: string;
}
