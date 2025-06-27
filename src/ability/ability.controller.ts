import { BadRequestException, Body, ConflictException, Controller, Get, HttpCode, HttpStatus, Post } from "@nestjs/common"
import { AbilityService } from "./ability.service"
import { Public } from "src/utils/decorators/auth/public.decorator"
import { CreateAbilityDto } from "./dto/CreateAbilityDto"
import { ResponseObject } from "src/user/types"

@Controller("admin/ability")
export class AbilityController {
  constructor(private readonly abilityService: AbilityService) {}

  @Public()
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateAbilityDto): Promise<void> {
    const result: ResponseObject = await this.abilityService.create(dto)
    if (!result.success) {
      if (result.message === "TYPE_NAME_UNIQUE") {
        throw new ConflictException("Un compétence avec ce nom existe déjà")
      }
      throw new BadRequestException(result.message)
    }
  }

  @Public()
  @Get()
  @HttpCode(HttpStatus.OK)
  async findAll() {
    const result: ResponseObject = await this.abilityService.findAll()
    if (!result.success) {
      throw new BadRequestException(result.message)
    }
    return result.data
  }
}
