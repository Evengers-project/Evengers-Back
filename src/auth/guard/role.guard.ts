import { CanActivate, ExecutionContext, Injectable, HttpException, HttpStatus } from "@nestjs/common"
import * as jwt from "jsonwebtoken"
import { ModuleRef, Reflector } from "@nestjs/core"
import { CHECK_OWNERSHIP_META } from "src/utils/decorators/role/check-ownership.decorator"
import { NO_CHECK_OWNERSHIP_KEY } from "src/utils/decorators/role/no-check-ownership.decorator"
import { ROLE_LEVEL_KEY } from "src/utils/decorators/role/role-level.decorator"
import { IS_PUBLIC_KEY } from "src/utils/decorators/auth/public.decorator"

@Injectable()
export class RoleGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private moduleRef: ModuleRef, //  permet de récupérer n'importe quel service dynamiquement
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest()
    //Récupération du header

    //on récupère la méthode voulu pour la récupération des donné lié à l'utilisateur
    const handler = context.getHandler()
    const noCheck = this.reflector.get<boolean>(NO_CHECK_OWNERSHIP_KEY, handler)
    const ownershipMeta = this.reflector.get<{ methodName: string; service: any }>(CHECK_OWNERSHIP_META, handler)
    const methodName = ownershipMeta?.methodName
    const serviceToken = ownershipMeta?.service
    const requiredLevel = this.reflector.get<number>(ROLE_LEVEL_KEY, handler)
    const isPublic = this.reflector.get<number>(IS_PUBLIC_KEY, handler)
    if (noCheck || isPublic) return true

    const authHeader = req.headers.authorization

    if (!authHeader) {
      throw new HttpException("Authorization header missing", HttpStatus.UNAUTHORIZED)
    }

    const token = authHeader.replace("Bearer ", "")
    const decoded = jwt.decode(token) as { sub: number; level: number } | null

    //Role Guard
    //décodage du token pour en extraire les données
    if (!decoded || typeof decoded.sub !== "number") {
      throw new HttpException("Invalid token", HttpStatus.BAD_REQUEST)
    }
    // si le level est inférieur on le rejette
    if (!requiredLevel || requiredLevel > decoded.level) {
      throw new HttpException("Unauthorized - insufficient role level", HttpStatus.UNAUTHORIZED)
    }
    // si privilège maximum il n'y a aucune vérification à faire
    if (decoded.level === 99) return true

    // CheckOwnership Guard
    // on ne verifie pas si c'est une route POST et GET
    const method = req.method.toUpperCase()
    const shouldCheckOwnership = ["PUT", "PATCH", "DELETE"].includes(method)
    if (!shouldCheckOwnership) return true

    if (!methodName || !serviceToken) {
      throw new HttpException("CheckOwnership is misconfigured", HttpStatus.INTERNAL_SERVER_ERROR)
    }

    const service = this.moduleRef.get(serviceToken, { strict: false })
    if (!service || typeof service[methodName] !== "function") {
      throw new HttpException("Ownership check method not found", HttpStatus.INTERNAL_SERVER_ERROR)
    }
    const id = Number(req.params.id)
    const result = await service[methodName](id)
    // si la donnée n'appartiens par à l'utilisateur il ne peut pas le faire
    if (!result?.success || result.data.userId !== decoded.sub) {
      throw new HttpException("Forbidden", HttpStatus.FORBIDDEN)
    }

    return true
  }
}
