import { Controller, Post, Body } from "@nestjs/common"
import { EventHasAbilityService } from "./eventHasAbility.service"
import { CreateEventHasAbilityDto } from "./dto/CreateEventHasAbilityDto"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"

@Controller("eventhasability")
export class EventHasAbilityController {
  constructor(private readonly eventHasAbilityService: EventHasAbilityService) {}

  // FIND

  @RoleLevel(70)
  @Post()
  async create(@Body() createEventHasAbilityDto: CreateEventHasAbilityDto): Promise<void> {
    const { abilityIds } = createEventHasAbilityDto
    await this.eventHasAbilityService.findAbilitiesExist(abilityIds)
    //await this.eventHasAbilityService.create(createEventHasAbilityDto)
  }

  // UPDATE

  // DELETE
}
