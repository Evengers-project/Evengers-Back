import { Module } from "@nestjs/common"
import { AvailabilityService } from "./availability.service"
import { AvailabilityController } from "./availability.controller"
import { UserService } from "src/user/user.service"
import { EventModule } from "src/event/event.module"
import { UserModule } from "src/user/user.module"

@Module({
  imports: [UserModule, EventModule],
  controllers: [AvailabilityController],
  providers: [AvailabilityService, UserService],
})
export class AvailabilityModule {}
