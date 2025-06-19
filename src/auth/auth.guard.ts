import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common"
import { Reflector } from "@nestjs/core"
import { JwtService } from "@nestjs/jwt"
import { Request } from "express"
import { IS_PUBLIC_KEY } from "src/utils/decorator/auth/public.decorator"

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private jwtService: JwtService,
    private reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    //Vérif si décorator isPublic présent / si oui ok pas de protection / si non protection
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [context.getHandler(), context.getClass()])
    if (isPublic) return true
    //Set le context de la requête en Http
    const request = context.switchToHttp().getRequest()
    //Extrait le token
    const token = this.extractTokenFromHeader(request)
    console.log("auth Guard")

    if (!token) {
      throw new UnauthorizedException("No jwt")
    }
    try {
      //Vérifie que le token possède 3 parties / test signature / test expiration
      const payload = await this.jwtService.verifyAsync(token, {
        secret: process.env.SECRET_KEY,
      })
      // 💡 We're assigning the payload to the request object here
      // so that we can access it in our route handlers
      request.user = payload
    } catch (error) {
      throw new UnauthorizedException(error)
    }
    return true
  }

  private extractTokenFromHeader(request: Request): string | undefined {
    //Récupere la requete et extrait le token si le token est bien de type Bearer
    const [type, token] = request.headers.authorization?.split(" ") ?? []
    return type === "Bearer" ? token : undefined
  }
}
