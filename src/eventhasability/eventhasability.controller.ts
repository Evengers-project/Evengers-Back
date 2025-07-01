import { Controller, Get, Post, Body, Patch, Param, Delete, HttpException, HttpStatus } from "@nestjs/common"
import { EventhasabilityService } from "./eventhasability.service"
import { CreateEventHasAbilityDto } from "./dto/create-eventhasability.dto"

@Controller("eventhasability")
export class EventhasabilityController {
  constructor(private readonly eventHasAbilityService: EventhasabilityService) {}

  @Post()
  async create(@Body() createEventHasAbilityDto: CreateEventHasAbilityDto): Promise<void> {
    const { abilityId } = createEventHasAbilityDto
    const allAbilityExist = await this.eventHasAbilityService.findAbilitiesExist(abilityId)
    if (!allAbilityExist) throw new HttpException("Ability Not Found", HttpStatus.NOT_FOUND)
    return this.eventHasAbilityService.create(createEventHasAbilityDto)
  }

  @Get()
  findAll() {
    return this.eventHasAbilityService.findAll()
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.eventHasAbilityService.findOne(+id)
  }

  @Patch(":id")
  update(@Param("id") id: string) {
    return this.eventHasAbilityService.update(+id)
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.eventHasAbilityService.remove(+id)
  }
}
