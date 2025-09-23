export class ListingsUpdatedEvent {
  static readonly name = 'listings.updated';
  constructor(
    public readonly listingId: number,
    public readonly userId: number,
    public readonly rawData: any,
    public readonly createdAt: Date,
    public readonly status: string,
  ) {}
}
