import { Module } from "@nestjs/common"
import { NotificationService } from "./notification.service"
import { NotificationController } from "./notification.controller"
import { UserhasnotificationModule } from "src/userHasNotification/userHasNotification.module"

@Module({
  imports: [UserhasnotificationModule],
  controllers: [NotificationController],
  providers: [NotificationService],
  exports: [NotificationService],
})
export class NotificationModule {}
