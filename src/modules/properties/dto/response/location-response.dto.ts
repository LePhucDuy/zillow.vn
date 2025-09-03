import { Exclude, Expose, Transform } from 'class-transformer';

@Exclude()
export class LocationResponseDto {
  @Expose()
  @Transform(({ obj }) => obj.coordinates?.[1])
  lat: number;

  @Expose()
  @Transform(({ obj }) => obj.coordinates?.[0])
  lng: number;
}
