import { Module } from "@nestjs/common"
import { NotificationService } from "./notification.service"
import { NotificationController } from "./notification.controller"
import { UserhasNotificationService } from "src/userhasnotification/userhasnotification.service"
import { UserhasnotificationModule } from "src/userhasnotification/userhasnotification.module"

@Module({
  imports: [UserhasnotificationModule],
  controllers: [NotificationController],
  providers: [NotificationService],
})
export class NotificationModule {}
