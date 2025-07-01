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
import { UserhasabilityModule } from "./userhasability/userhasability.module"
import { AvailabilityModule } from "./availability/availability.module"
import { RoleGuard } from "./auth/guard/role.guard"
import { TypeModule } from "./type/type.module"
import { AbilityModule } from "./ability/ability.module"
import { AssociationModule } from "./association/association.module"
import { UserhasassociationModule } from "./userhasassociation/userhasassociation.module"
import { PresetModule } from "./preset/preset.module"
import { UserhaseventandhabilityModule } from './userhaseventandhability/userhaseventandhability.module';
import { EventhasabilityModule } from './eventhasability/eventhasability.module';
import { NotificationController } from "./notification/notification.controller"
import { NotificationModule } from "./notification/notification.module"
import { UserhasnotificationModule } from "./userhasnotification/userhasnotification.module"
import { UserhaseventModule } from './userhasevent/userhasevent.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    UserModule,
    RoleModule,
    ProfileModule,
    AddressModule,
    EventModule,
    UserhasabilityModule,
    AvailabilityModule,
    TypeModule,
    AbilityModule,
    AssociationModule,
    UserhasassociationModule,
    PresetModule,
    NotificationModule,
    UserhasnotificationModule,
    UserhaseventandhabilityModule,
    EventhasabilityModule,
    AssociationModule,
    UserhaseventModule,
  ],
  controllers: [NotificationController],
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
