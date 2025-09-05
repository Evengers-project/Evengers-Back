import { Module } from "@nestjs/common"
import { EventController } from "./event.controller"
import { EventService } from "./event.service"
import { EventHasAbilityModule } from "src/eventHasAbility/eventHasAbility.module"
import { UserHasEventAndAbilityModule } from "src/userHasEventAndAbility/userHasEventAndAbility.module"
import { UserHasEventModule } from "src/userHasEvent/userHasEvent.module"
import { AddressModule } from "src/address/address.module"
import { NotificationModule } from "src/notification/notification.module"

@Module({
  imports: [EventHasAbilityModule, UserHasEventAndAbilityModule, UserHasEventModule, AddressModule, NotificationModule],
  exports: [EventService],
  controllers: [EventController],
  providers: [EventService],
})
export class EventModule {}
