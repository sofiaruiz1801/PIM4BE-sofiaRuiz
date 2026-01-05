import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Observable } from 'rxjs';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers.authorization;
    // authHeader = 'Bearer token'
    if (!authHeader) return false;

    const token: string = authHeader.split(' ')[1];
    // authHeader = ['Bearer', 'token']

    if (!token) return false;

    const secret = process.env.JWT_SECRET;
    try {
      const user = this.jwtService.verify(token, { secret }); // devuelve un objeto con la info dentro del payload
      user.iat = new Date(user.iat * 1000);
      user.exp = new Date(user.exp * 1000);

      request.user = user;

      console.log(user);
      return true;
    } catch (error) {
      console.log(error);
      return false;
    }
  }
}
