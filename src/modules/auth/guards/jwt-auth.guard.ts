import { IS_PUBLIC_KEY } from '@/modules/shared/constant/meta-data';
import {
  ExecutionContext,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  private readonly logger = new Logger(JwtAuthGuard.name);

  constructor(private reflector: Reflector) {
    super();
  }
  extractTokenFromHeader(headerAuthorize: string) {
    if (headerAuthorize && headerAuthorize.startsWith('Bearer ')) {
      return headerAuthorize.split(' ')[1];
    }
    return null;
  }

  canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest();
    const headerAuthorize = request.headers.authorization;
    const token = this.extractTokenFromHeader(headerAuthorize as string);
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic && !token) {
      return true;
    }

    if (!token) {
      throw new UnauthorizedException();
    }

    return super.canActivate(context);
  }
}
