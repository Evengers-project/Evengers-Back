import { Module } from "@nestjs/common"
import { SseController } from "./sse.controller"
import { NotificationModule } from "src/notification/notification.module"

@Module({
  imports: [NotificationModule],
  controllers: [SseController],
  providers: [],
})
export class SseModule {}
