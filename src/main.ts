import { NestFactory } from "@nestjs/core"
import { AppModule } from "./app.module"
import { HttpExceptionFilter } from "./utils/exeption-filters/http-exception.filter"
import { PrismaExceptionFilter } from "./utils/exeption-filters/prisma-exeption.filter"
import { ValidationPipe } from "@nestjs/common"

async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  app.enableCors({
    origin: ["http://localhost:5173"],
    methods: ["GET", "PUT", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
  app.useGlobalFilters(new HttpExceptionFilter(), new PrismaExceptionFilter())
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }))
  //await app.listen(process.env.PORT ?? 3000)

  const port = Number(process.env.PORT ?? 3000)
  await app.listen(port, "127.0.0.1")
  const url = await app.getUrl()
  console.log(`Flux SSE disponible : http://localhost:${port}/events/stream`)
}
bootstrap()
