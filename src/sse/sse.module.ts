import { Module } from "@nestjs/common"
import { SseNotificationController } from "./sseNotification.controller"
import { NotificationModule } from "src/notification/notification.module"

@Module({
  imports: [NotificationModule],
  controllers: [SseNotificationController],
  providers: [],
})
export class SseModule {}
