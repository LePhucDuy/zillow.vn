export class BrokerRegisteredEvent {
  static readonly name = 'broker.registered';

  constructor(
    public readonly brokerId: number,
    public readonly userId: number,
    public readonly fullName: string,
  ) {}
}
