import { Controller, Get, Post, Body, Patch, Param, Delete, HttpException, HttpStatus } from "@nestjs/common"
import { EventhasabilityService } from "./eventhasability.service"
import { CreateEventHasAbilityDto } from "./dto/create-eventhasability.dto"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
import { CheckOwnership } from "src/utils/decorators/role/check-ownership.decorator"

@Controller("eventhasability")
export class EventhasabilityController {
  constructor(private readonly eventHasAbilityService: EventhasabilityService) {}

  @RoleLevel(70)
  @Post()
  async create(@Body() createEventHasAbilityDto: CreateEventHasAbilityDto): Promise<void> {
    const { abilityId } = createEventHasAbilityDto
    const allAbilityExist = await this.eventHasAbilityService.findAbilitiesExist(abilityId)
    if (!allAbilityExist) throw new HttpException("Ability Not Found", HttpStatus.NOT_FOUND)
    await this.eventHasAbilityService.create(createEventHasAbilityDto)
  }

  @RoleLevel(70)
  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.eventHasAbilityService.findOne(+id)
  }

  @RoleLevel(70)
  @CheckOwnership("findOne", EventhasabilityService)
  @Patch(":id")
  update(@Param("id") id: string) {
    return this.eventHasAbilityService.update(+id)
  }
}
