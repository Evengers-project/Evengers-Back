import { NestFactory } from "@nestjs/core"
import { AppModule } from "./app.module"
import { ValidationPipe } from "@nestjs/common"
//import { HttpExceptionFilter } from "./exception-filters/http-exception.filters"

async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  // Activation globale de class-validator
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // ignore les champs non listés dans le DTO
      forbidNonWhitelisted: true, // retourne une erreur si champ en trop
      transform: true, // transforme le JSON en instance de classe
      stopAtFirstError: true, // s'arrête au premier message d'erreur
    }),
  )
  app.enableCors({
    origin: ["http://localhost:5173/"],
    methods: ["GET", "PUT", "POST", "PATCH", "DELETE"],
    allowHeaders: ["Content-Type", "Authorization"],
  }),
    //app.useGlobalFilters(new HttpExceptionFilter())

    await app.listen(process.env.PORT ?? 3000)

  console.log(`Serveur lancé sur : http://localhost:3000}`)
}
bootstrap()
