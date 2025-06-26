import { Module } from "@nestjs/common"
import { PrismaModule } from "prisma/prisma.module"
import { AuthModule } from "./auth/auth.module"
import { UserModule } from "./user/user.module"
import { RoleModule } from "./role/role.module"
import { AuthGuard } from "./auth/guard/auth.guard"
import { APP_GUARD } from "@nestjs/core"
import { PresetModule } from './preset/preset.module';
import { TypeModule } from './type/type.module';
import { AbilityModule } from './ability/ability.module';

@Module({
  imports: [PrismaModule, AuthModule, UserModule, RoleModule, PresetModule, TypeModule, AbilityModule],
  controllers: [],
  providers: [
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
  ],
})
export class AppModule {}
