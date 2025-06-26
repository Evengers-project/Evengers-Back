import { Module } from "@nestjs/common"
import { PrismaModule } from "prisma/prisma.module"
import { AuthModule } from "./auth/auth.module"
import { UserModule } from "./user/user.module"
import { RoleModule } from "./role/role.module"
import { AuthGuard } from "./auth/guard/auth.guard"
import { APP_GUARD } from "@nestjs/core"
import { ProfileModule } from "./profile/profile.module"
import { AddressModule } from "./address/address.module"
import { EventModule } from "./event/event.module"

@Module({
  imports: [PrismaModule, AuthModule, UserModule, RoleModule, ProfileModule, AddressModule, EventModule],
  controllers: [],
  providers: [
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
  ],
})
export class AppModule {}
