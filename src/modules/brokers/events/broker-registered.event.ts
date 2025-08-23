export class BrokerRegisteredEvent {
  static readonly name = 'broker.registered';

  constructor(public readonly brokerId: number) {}
}
