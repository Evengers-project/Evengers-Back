import { BadRequestException, Body, Controller, Get, Param, ParseIntPipe, Patch, Post } from "@nestjs/common"
import { PresetService } from "./preset.service"
import { CreatePresetDto } from "./dto/CreatePresetDto"
import { TypeService } from "src/type/type.service"
import { Ability, Preset } from "@prisma/client"
import { EventHasAbilityService } from "src/eventHasAbility/eventHasAbility.service"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
import { UpdatePresetDto } from "./dto/UpdatePresetDto"

@Controller("preset")
export class PresetController {
  constructor(
    private readonly presetService: PresetService,
    private readonly typeService: TypeService,
    private readonly eventHasAbilityService: EventHasAbilityService,
  ) {}

  @RoleLevel(70)
  @Get()
  async findAll(): Promise<Preset[]> {
    return this.presetService.findAll()
  }

  @RoleLevel(70)
  @Get("/type/:id")
  async findByType(@Param("id", ParseIntPipe) id: number): Promise<Preset[]> {
    return this.presetService.findByType(id)
  }

  @RoleLevel(70)
  @Get(":id")
  async findById(@Param("id", ParseIntPipe) id: number): Promise<Preset & { abilities: Ability[] }> {
    return this.presetService.findOneWithAbilities(id)
  }

  @RoleLevel(99)
  @Post()
  async create(@Body() dto: CreatePresetDto): Promise<void> {
    // 1) Vérif que le Type existe
    await this.typeService.findById(dto.typeId)

    // 2) Vérif que toutes les abilities existent
    const allAbilitiesExist = await this.eventHasAbilityService.findAbilitiesExist(dto.abilityIds)
    if (!allAbilitiesExist) throw new BadRequestException(`Une ou plusieurs compétences invalides`)

    await this.presetService.create(dto)
  }
  @RoleLevel(99)
  @Patch(":id")
  async update(@Param("id", ParseIntPipe) id: number, @Body() dto: UpdatePresetDto): Promise<void> {
    await this.presetService.update(id, dto)
  }

  // DELETE
}
