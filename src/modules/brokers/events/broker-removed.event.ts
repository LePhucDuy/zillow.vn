export class BrokerRemovedEvent {
  static readonly name = 'broker.removed';

  constructor(public readonly brokerId: number) {}
}
