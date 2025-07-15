import { Module } from "@nestjs/common"
import { EventHasAbilityController } from "./eventHasAbility.controller"
import { EventHasAbilityService } from "./eventHasAbility.service"

@Module({
  exports: [EventHasAbilityService],
  controllers: [EventHasAbilityController],
  providers: [EventHasAbilityService],
})
export class EventHasAbilityModule {}
