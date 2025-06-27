import { Module } from "@nestjs/common"
import { UserhasNotificationController } from "./userhasnotification.controller"
import { UserhasNotificationService } from "./userhasnotification.service"

@Module({
  exports: [UserhasNotificationService],
  controllers: [UserhasNotificationController],
  providers: [UserhasNotificationService],
})
export class UserhasnotificationModule {}
