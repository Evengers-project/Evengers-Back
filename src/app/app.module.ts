import { Module } from "@nestjs/common"
import { AppController } from "./app.controller"
import { AppService } from "./app.service"
import { PrismaModule } from "prisma/prisma.module"
import { AuthModule } from "src/auth/auth.module"
import { APP_GUARD } from "@nestjs/core"
import { AuthGuard } from "src/auth/auth.guard"

@Module({
  imports: [PrismaModule, AuthModule, PrismaModule],
  controllers: [AppController],
  providers: [
    AppService,
    //Ajout global du guard pour token sur toutes les routes
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
  ],
})
export class AppModule {}
