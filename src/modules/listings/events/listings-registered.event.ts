export class ListingsRegisteredEvent {
  static readonly name = 'listings.registered';

  constructor(public readonly listingId: number) {}
}
