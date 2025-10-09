import { IsString } from 'class-validator';

export class ProcessFileDto {
  @IsString()
  provinceCode: string;
}
