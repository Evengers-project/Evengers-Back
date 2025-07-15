import { Module } from "@nestjs/common"
import { UserHasAbilityController } from "./userHasAbility.controller"
import { UserHasAbilityService } from "./userHasAbility.service"

@Module({
  exports: [UserHasAbilityService],
  providers: [UserHasAbilityService],
  controllers: [UserHasAbilityController],
})
export class UserHasAbilityModule {}
