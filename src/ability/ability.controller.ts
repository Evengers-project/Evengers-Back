import { BadRequestException, Body, Controller, Get, Param, ParseIntPipe, Patch, Post } from "@nestjs/common"
import { AbilityService } from "./ability.service"
import { CreateOrUpdateAbilityDto } from "./dto/CreateOrUpdateAbilityDto"
import { ResponseObject } from "src/user/types"
import { Ability } from "@prisma/client"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"

@Controller("ability")
export class AbilityController {
  constructor(private readonly abilityService: AbilityService) {}

  @RoleLevel(20)
  @Get()
  async findAll(): Promise<Ability[]> {
    const result: ResponseObject = await this.abilityService.findAll()
    if (!result.success) throw new BadRequestException(result.message)
    return result.data
  }

  @RoleLevel(99)
  @Post()
  async create(@Body() dto: CreateOrUpdateAbilityDto): Promise<void> {
    const result: ResponseObject = await this.abilityService.create(dto)
    if (!result.success) throw new BadRequestException(result.message)
  }

  @RoleLevel(99)
  @Patch(":id")
  async update(@Param("id", ParseIntPipe) id: number, @Body() body: CreateOrUpdateAbilityDto): Promise<void> {
    const result: ResponseObject = await this.abilityService.update(id, body)
    if (!result.success) throw new BadRequestException(result.message)
    return result.data
  }
}
