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
import { UserHasAbilityModule } from "./userHasAbility/userHasAbility.module"
import { AvailabilityModule } from "./availability/availability.module"
import { RoleGuard } from "./auth/guard/role.guard"
import { TypeModule } from "./type/type.module"
import { AbilityModule } from "./ability/ability.module"
import { AssociationModule } from "./association/association.module"
import { UserHasAssociationModule } from "./userHasAssociation/userHasAssociation.module"
import { PresetModule } from "./preset/preset.module"
import { UserHasEventAndAbilityModule } from "./userHasEventAndAbility/userHasEventAndAbility.module"
import { EventHasAbilityModule } from "./eventHasAbility/eventHasAbility.module"
import { NotificationModule } from "./notification/notification.module"
import { UserhasnotificationModule } from "./userHasNotification/userHasNotification.module"
import { UserHasEventModule } from "./userHasEvent/userHasEvent.module"
import { GeoLocModule } from './geoLoc/geoLoc.module';
import { SseController } from "./websocket/sse.controller"
import { ChatGateway } from "./websocket/websocket.gateway"
import { NotifSSEController } from "./notif-sse/notifSSE.controller"
import { NotifSSEModule } from "./notif-sse/notifSSE.module"

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    UserModule,
    RoleModule,
    ProfileModule,
    AddressModule,
    EventModule,
    UserHasAbilityModule,
    AvailabilityModule,
    TypeModule,
    AbilityModule,
    AssociationModule,
    UserHasAssociationModule,
    PresetModule,
    NotificationModule,
    UserhasnotificationModule,
    UserHasEventAndAbilityModule,
    EventHasAbilityModule,
    AssociationModule,
    UserHasEventModule,
    GeoLocModule,
    NotifSSEModule,
  ],
  controllers: [],
  providers: [
    //ChatGateway,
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
