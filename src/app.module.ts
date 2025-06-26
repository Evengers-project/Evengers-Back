import { Module } from "@nestjs/common"
import { PrismaModule } from "prisma/prisma.module"
import { AuthModule } from "./auth/auth.module"
import { UserModule } from "./user/user.module"
import { RoleModule } from "./role/role.module"
import { AuthGuard } from "./auth/guard/auth.guard"
import { APP_GUARD } from "@nestjs/core"
import { EventModule } from "./event/event.module"
import { AvailabilityModule } from "./availability/availability.module"
import { RoleGuard } from "./auth/guard/role.guard"

@Module({
  imports: [PrismaModule, AuthModule, UserModule, RoleModule, EventModule, AvailabilityModule],
  controllers: [],
  providers: [
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RoleGuard,
    },
  ],
})
export class AppModule {}
