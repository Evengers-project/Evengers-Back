import { Module } from "@nestjs/common"
import { UserHasEventAndAbilityService } from "./userHasEventAndAbility.service"
import { UserHasEventAndAbilityController } from "./userHasEventAndAbility.controller"

@Module({
  exports: [UserHasEventAndAbilityService],
  controllers: [UserHasEventAndAbilityController],
  providers: [UserHasEventAndAbilityService],
})
export class UserHasEventAndAbilityModule {}
