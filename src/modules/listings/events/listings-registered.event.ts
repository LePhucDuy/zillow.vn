export class ListingsRegisteredEvent {
  static readonly name = 'listings.registered';

  constructor(
    public readonly listingId: number,
    public readonly createdById: number,
    public readonly rawData: any,
  ) {}
}
