import { Module } from "@nestjs/common"
import { UserHasEventAndAbilityService } from "./userhaseventandability.service"
import { UserhaseventandhabilityController } from "./userhaseventandability.controller"

@Module({
  exports: [UserHasEventAndAbilityService],
  controllers: [UserhaseventandhabilityController],
  providers: [UserHasEventAndAbilityService],
})
export class UserhaseventandhabilityModule {}
