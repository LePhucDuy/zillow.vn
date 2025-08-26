import { IsArray, IsEnum, ArrayMinSize, ArrayMaxSize } from 'class-validator';

export class LocationDto {
  @IsEnum(['Point'])
  type: 'Point';

  @IsArray()
  @ArrayMinSize(2)
  @ArrayMaxSize(2)
  coordinates: [number, number];
}
