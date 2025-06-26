import { Module } from "@nestjs/common"
import { PrismaModule } from "prisma/prisma.module"
import { AuthModule } from "./auth/auth.module"
import { UserModule } from "./user/user.module"
import { RoleModule } from "./role/role.module"
import { AuthGuard } from "./auth/guard/auth.guard"
import { APP_GUARD } from "@nestjs/core"
import { EventModule } from './event/event.module';

@Module({
  imports: [PrismaModule, AuthModule, UserModule, RoleModule, EventModule],
  controllers: [],
  providers: [
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
  ],
})
export class AppModule {}
