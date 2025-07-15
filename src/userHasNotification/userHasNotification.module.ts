import { Module } from "@nestjs/common"
import { UserHasNotificationService } from "./userHasNotification.service"
import { UserHasNotificationController } from "./userHasNotification.controller"

@Module({
  exports: [UserHasNotificationService],
  controllers: [UserHasNotificationController],
  providers: [UserHasNotificationService],
})
export class UserhasnotificationModule {}
