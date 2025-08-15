import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-local';
import { AuthService } from '../auth.service';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private authService: AuthService) {
    super({
      usernameField: 'phone',
      passwordField: 'password',
      passReqToCallback: true,
    });
  }

  async validate(req: any, phone: string, password: string): Promise<any> {
    const provinceCode = req.body.provinceCode;
    const user = await this.authService.validateUser(
      phone,
      password,
      provinceCode,
    );

    if (!user) {
      throw new UnauthorizedException();
    }

    return user;
  }
}
