import { BadRequestException, Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Type } from "@nestjs/common"
import { ResponseObject } from "src/user/types"
import { CreateOrUpdateTypeDto } from "./dto/CreateOrUpdateTypeDto"
import { TypeService } from "./type.service"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"

@Controller("type")
export class TypeController {
  constructor(private readonly typeService: TypeService) {}

  @RoleLevel(20)
  @Get()
  async findAll(): Promise<Type[]> {
    const result: ResponseObject = await this.typeService.findAll()
    if (!result.success) throw new BadRequestException(result.message)
    return result.data
  }

  @RoleLevel(99)
  @Post()
  async create(@Body() dto: CreateOrUpdateTypeDto): Promise<void> {
    const result: ResponseObject = await this.typeService.create(dto)
    if (!result.success) throw new BadRequestException(result.message)
  }

  @RoleLevel(99)
  @Patch(":id")
  async update(@Param("id", ParseIntPipe) id: number, @Body() dto: CreateOrUpdateTypeDto): Promise<void> {
    const result: ResponseObject = await this.typeService.update(id, dto)
    if (!result.success) throw new BadRequestException(result.message)
  }
}
