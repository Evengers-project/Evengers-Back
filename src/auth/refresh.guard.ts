import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common"
import { JwtService } from "@nestjs/jwt"
import { Request } from "express"

@Injectable()
export class RefreshAuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    //Set le context de la requête en Http
    const request = context.switchToHttp().getRequest()
    //Extrait le token
    const token = this.extractTokenFromHeader(request)
    console.log("refresh auth Guard")

    if (!token) {
      throw new UnauthorizedException("No jwt")
    }
    try {
      //Vérifie que le token possède 3 parties / test signature / test expiration
      const payload = await this.jwtService.verifyAsync(token, {
        secret: process.env.REFRESH_SECRET_KEY,
      })
      //Ajout du payload et du refresh dans la request
      request.user = payload
      request.refreshToken = token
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
