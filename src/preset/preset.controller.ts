import { BadRequestException, Body, ConflictException, Controller, Get, Post, UseGuards } from "@nestjs/common"
import { AdminGuard } from "src/auth/guard/admin.guard"
import { PresetService } from "./preset.service"
import { CreatePresetDto } from "./dto/CreatePresetDto"
import { TypeService } from "src/type/type.service"
import { AbilityService } from "src/ability/ability.service"
import { Public } from "src/utils/decorators/auth/public.decorator"

@Controller("admin/preset")
//@UseGuards(AdminGuard)
export class PresetController {
  constructor(
    private readonly presetService: PresetService,
    private readonly typeService: TypeService,
    private readonly abilityService: AbilityService,
  ) {}

  @Public()
  @Post()
  async create(@Body() dto: CreatePresetDto) {
    // 1) Vérif que le Type existe
    const { success: typeExists } = await this.typeService.findOne(dto.typeId)
    if (!typeExists) {
      throw new BadRequestException(`Type #${dto.typeId} invalide`)
    }

    // 2) Vérif que toutes les abilities existent
    const { success: allAbilitiesExist, data: count } = await this.abilityService.countByIds(dto.abilityIds)
    if (!allAbilitiesExist || count !== dto.abilityIds.length) {
      throw new BadRequestException(`Une ou plusieurs compétences invalides`)
    }

    // 3) Création
    const result = await this.presetService.create(dto)
    if (!result.success) {
      const errMsg: string = result.message ?? "Erreur lors de la création du preset"

      if (/(Unique constraint failed)/.test(errMsg)) {
        throw new ConflictException("Un preset avec ce nom existe déjà")
      }
      throw new BadRequestException(errMsg)
    }
    return result.data
  }

  @Public()
  @Get()
  async findAll() {
    const result = await this.presetService.findAll()
    if (!result.success) {
      throw new BadRequestException(result.message)
    }
    return result.data
  }
}
