import { BadRequestException, Body, Controller, Get, Post } from "@nestjs/common"
import { PresetService } from "./preset.service"
import { CreatePresetDto } from "./dto/CreatePresetDto"
import { TypeService } from "src/type/type.service"
import { Preset } from "@prisma/client"
import { EventhasabilityService } from "src/eventhasability/eventhasability.service"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"

@Controller("preset")
export class PresetController {
  constructor(
    private readonly presetService: PresetService,
    private readonly typeService: TypeService,
    //private readonly abilityService: AbilityService,
    private readonly eventhasabilityService: EventhasabilityService,
  ) {}

  @RoleLevel(99)
  @Get()
  async findAll(): Promise<Preset[]> {
    const result = await this.presetService.findAll()
    if (!result.success) throw new BadRequestException(result.message)
    return result.data
  }

  @RoleLevel(99)
  @Post()
  async create(@Body() dto: CreatePresetDto): Promise<void> {
    // 1) Vérif que le Type existe
    const { success: typeExists } = await this.typeService.findById(dto.typeId)
    if (!typeExists) throw new BadRequestException(`Type #${dto.typeId} invalide`)

    // 2) Vérif que toutes les abilities existent
    const allAbilitiesExist = await this.eventhasabilityService.findAbilitiesExist(dto.abilityIds)
    if (!allAbilitiesExist) throw new BadRequestException(`Une ou plusieurs compétences invalides`)

    // 3) Création
    const result = await this.presetService.create(dto)
    if (!result.success) throw new BadRequestException(result.message)
  }
}
