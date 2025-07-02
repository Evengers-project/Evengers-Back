import { Module } from "@nestjs/common"
import { UserHasEventService } from "./userhasevent.service"
import { UserHasEventController } from "./userhasevent.controller"

@Module({
  exports: [UserHasEventService],
  controllers: [UserHasEventController],
  providers: [UserHasEventService],
})
export class UserhaseventModule {}
