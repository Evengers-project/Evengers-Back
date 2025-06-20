import { NestFactory } from "@nestjs/core"
import { AppModule } from "./app.module"
import { ValidationPipe } from "@nestjs/common"

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  )

  app.enableCors({
    origin: ["http://localhost:5173"], // Remplace par le bon domaine front
    credentials: true, // Permet d'envoyer les cookies/headers d'auth
  })

  await app.listen(process.env.PORT ?? 3000)
  console.log(`\nServeur Nest : http://localhost:3000`)
}
bootstrap()
