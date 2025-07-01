import { Module } from "@nestjs/common"
import { EventController } from "./event.controller"
import { EventService } from "./event.service"
import { EventhasabilityModule } from "src/eventhasability/eventhasability.module"
import { UserhaseventandhabilityModule } from "src/userhaseventandhability/userhaseventandhability.module"

@Module({
  imports: [EventhasabilityModule, UserhaseventandhabilityModule],
  exports: [EventService],
  controllers: [EventController],
  providers: [EventService],
})
export class EventModule {}
