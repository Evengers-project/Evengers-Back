import { Module } from "@nestjs/common"
import { EventController } from "./event.controller"
import { EventService } from "./event.service"
import { TypeService } from "src/type/type.service"

@Module({
  controllers: [EventController],
  providers: [EventService],
})
export class EventModule {}
