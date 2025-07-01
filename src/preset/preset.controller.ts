import { BadRequestException, Body, ConflictException, Controller, Get, HttpCode, HttpStatus, Post, UseGuards } from "@nestjs/common"
import { PresetService } from "./preset.service"
import { CreatePresetDto } from "./dto/CreatePresetDto"
import { TypeService } from "src/type/type.service"
import { AbilityService } from "src/ability/ability.service"
import { Public } from "src/utils/decorators/auth/public.decorator"
import { Preset } from "@prisma/client"
import { EventhasabilityService } from "src/eventhasability/eventhasability.service"

@Controller("admin/preset")
export class PresetController {
  constructor(
    private readonly presetService: PresetService,
    private readonly typeService: TypeService,
    //private readonly abilityService: AbilityService,
    private readonly eventhasabilityService: EventhasabilityService,
  ) {}

  @Public()
  @Get()
  async findAll(): Promise<Preset[]> {
    const result = await this.presetService.findAll()
    if (!result.success) throw new BadRequestException(result.message)
    return result.data
  }

  @Public()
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
