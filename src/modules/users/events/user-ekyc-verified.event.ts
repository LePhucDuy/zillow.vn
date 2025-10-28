export class UserEkycVerifiedEvent {
  static readonly eventName = 'user.ekyc.verified';

  constructor(public readonly userId: number) {}
}
