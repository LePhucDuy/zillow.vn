export class ListingsRemovedEvent {
  static readonly name = 'listings.removed';

  constructor(public readonly listingId: number) {}
}
