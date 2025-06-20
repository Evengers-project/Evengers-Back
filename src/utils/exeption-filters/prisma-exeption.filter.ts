import { ExceptionFilter, Catch, ArgumentsHost, HttpStatus } from "@nestjs/common"
import { Prisma } from "@prisma/client"
import { Request, Response } from "express"

@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter implements ExceptionFilter {
  catch(exception: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost) {
    const ctx = host.switchToHttp()
    const response = ctx.getResponse<Response>()
    const request = ctx.getRequest<Request>()
    let status: HttpStatus = HttpStatus.BAD_REQUEST
    let message: string = "Bad request"
    switch (exception.code) {
      case "P2002": // Violation d'unicité (ex: email déjà utilisé)
        status = HttpStatus.CONFLICT
        message = "contrainte d'unicité violée"
        break

      case "P2025": // Objet non trouvé
        status = HttpStatus.NOT_FOUND
        message = "Ressource non trouvée"
        break

      default:
        message = exception.message
        break
    }
    response.status(status).json({
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      message,
    })
  }
}
