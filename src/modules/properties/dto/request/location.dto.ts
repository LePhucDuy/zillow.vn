import { IsArray, IsEnum, ArrayMinSize, ArrayMaxSize, IsNumber } from 'class-validator';
import { Transform } from 'class-transformer';

export class LocationDto {
  @IsEnum(['Point'])
  type: 'Point';

  @IsArray()
  @ArrayMinSize(2)
  @ArrayMaxSize(2)
  coordinates: [number, number];

  constructor(lat: number, lng: number) {
    this.type = 'Point';
    this.coordinates = [lng, lat];
  }
}
