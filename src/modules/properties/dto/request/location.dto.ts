import { ArrayMaxSize, ArrayMinSize, IsArray, IsEnum } from 'class-validator';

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
