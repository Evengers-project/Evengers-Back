import { NestFactory } from "@nestjs/core"
import { AppModule } from "./app.module"
import { ValidationPipe } from "@nestjs/common"
import { PrismaExceptionFilter } from "./utils/exeption-filters/prisma-exeption.filter"
import { HttpExceptionFilter } from "./utils/exeption-filters/http-exception.filter"
async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  )
  app.useGlobalFilters(new HttpExceptionFilter(), new PrismaExceptionFilter())
  app.enableCors({
    origin: ["http://localhost:5173"],
    methods: ["GET", "PUT", "POST", "PATCH", "DELETE"],
    allowHeaders: ["Content-Type", "Authorization"],
  })
  await app.listen(process.env.PORT ?? 3000)
}
// eslint-disable-next-line @typescript-eslint/no-floating-promises
bootstrap()
