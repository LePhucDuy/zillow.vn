import { IsOptional, IsObject } from 'class-validator';

export class UpsertWebConfigDto {
  @IsOptional()
  @IsObject()
  contact_info?: Record<string, any>;

  @IsOptional()
  @IsObject()
  store?: Record<string, any>;

  @IsOptional()
  @IsObject()
  social?: Record<string, any>;
}
