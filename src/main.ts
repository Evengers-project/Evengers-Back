import { NestFactory } from "@nestjs/core"
import { AppModule } from "./app.module"
import { HttpExceptionFilter } from "./utils/exeption-filters/http-exception.filter"
import { PrismaExceptionFilter } from "./utils/exeption-filters/prisma-exeption.filter"

async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  app.enableCors({
    origin: ["http://localhost:5173"],
    methods: ["GET", "PUT", "POST", "PATCH", "DELETE"],
    allowHeaders: ["Content-Type", "Authorization"],
  })
  app.useGlobalFilters(new HttpExceptionFilter(), new PrismaExceptionFilter())
  await app.listen(process.env.PORT ?? 3000)
}
bootstrap()
