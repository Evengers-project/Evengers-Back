import { Body, Controller, forwardRef, Get, Inject, Param, ParseIntPipe, Patch, Post, Query } from "@nestjs/common"
import { AbilityService } from "./ability.service"
import { CreateOrUpdateAbilityDto } from "./dto/CreateOrUpdateAbilityDto"
import { Ability } from "@prisma/client"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
import { PresetService } from "src/preset/preset.service"

@Controller("ability")
export class AbilityController {
  constructor(
    private readonly abilityService: AbilityService,
    @Inject(forwardRef(() => PresetService))
    private readonly presetService: PresetService,
  ) {}

  @RoleLevel(70)
  @Get("byPreset")
  async findAbilitiesByPresetId(@Query("presetId", ParseIntPipe) presetId: number): Promise<Ability[]> {
    await this.presetService.findById(presetId)
    return await this.abilityService.findAbilitiesByPresetId(presetId)
  }

  @RoleLevel(20)
  @Get()
  async findAll(): Promise<Ability[]> {
    return this.abilityService.findAll()
  }

  @RoleLevel(20)
  @Get(":id")
  async findById(@Param("id", ParseIntPipe) id: number): Promise<Ability> {
    return this.abilityService.findById(id)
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
