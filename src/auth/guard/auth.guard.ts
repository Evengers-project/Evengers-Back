import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common"
import { JwtService } from "@nestjs/jwt"
import { Request } from "express"
import { JwtPayload, RequestWithPayload } from "../types"
import { Reflector } from "@nestjs/core"
import { IS_PUBLIC_KEY } from "src/utils/decorators/auth/public.decorator"

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    //injection de dépendance
    private jwtService: JwtService, // const jwtService = new JwtService
    private reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [context.getHandler(), context.getClass()])

    if (isPublic) return true

    const request: RequestWithPayload = context.switchToHttp().getRequest()
    const token = this.extractTokenFromHeader(request)

    if (!token) {
      throw new UnauthorizedException("no jwt")
    }
    try {
      const payload: JwtPayload = await this.jwtService.verifyAsync(token, {
        secret: process.env.SECRET_KEY,
      })
      request.user = payload
    } catch (error) {
      console.log("error", error)

      throw new UnauthorizedException(error)
    }
    return true
  }

  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(" ") ?? []
    return type === "Bearer" ? token : undefined
  }
}
