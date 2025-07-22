import { Controller, Post, Body } from "@nestjs/common"
import { EventHasAbilityService } from "./eventHasAbility.service"
import { CreateEventHasAbilityDto } from "./dto/CreateEventHasAbilityDto"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"

@Controller("eventhasability")
export class EventHasAbilityController {
  constructor(private readonly eventHasAbilityService: EventHasAbilityService) {}

  // FIND

  // UPDATE

  // DELETE
}
