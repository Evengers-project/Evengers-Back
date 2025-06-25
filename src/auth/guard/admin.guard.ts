import { CanActivate, ExecutionContext, ForbiddenException, Injectable, UnauthorizedException } from "@nestjs/common"
@Injectable()
export class AdminGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest()
    const user = request.user

    if (!user) throw new UnauthorizedException("User not authenticated")

    if (user.role_id !== 4) {
      throw new ForbiddenException("Access denied: Admins only")
    }

    return true
  }
}
