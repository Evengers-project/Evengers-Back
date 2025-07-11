import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post } from "@nestjs/common"
import { AbilityService } from "./ability.service"
import { CreateOrUpdateAbilityDto } from "./dto/CreateOrUpdateAbilityDto"
import { Ability } from "@prisma/client"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"

@Controller("ability")
export class AbilityController {
  constructor(private readonly abilityService: AbilityService) {}

  // FIND ONE

  @RoleLevel(20)
  @Get()
  async findAll(): Promise<Ability[]> {
    return this.abilityService.findAll()
  }

  @RoleLevel(99)
  @Post()
  async create(@Body() dto: CreateOrUpdateAbilityDto): Promise<void> {
    await this.abilityService.create(dto)
  }

  @RoleLevel(99)
  @Patch(":id")
  async update(@Param("id", ParseIntPipe) id: number, @Body() body: CreateOrUpdateAbilityDto): Promise<void> {
    await this.abilityService.update(id, body)
  }

  // DELETE
}
