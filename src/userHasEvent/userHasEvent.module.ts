import { Module } from "@nestjs/common"
import { UserHasEventService } from "./userHasEvent.service"
import { UserHasEventController } from "./userHasEvent.controller"

@Module({
  exports: [UserHasEventService],
  controllers: [UserHasEventController],
  providers: [UserHasEventService],
})
export class UserHasEventModule {}
