import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post } from "@nestjs/common"
import { CreateOrUpdateTypeDto } from "./dto/CreateOrUpdateTypeDto"
import { TypeService } from "./type.service"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
import { Type } from "@prisma/client"

@Controller("type")
export class TypeController {
  constructor(private readonly typeService: TypeService) {}

  @RoleLevel(20)
  @Get()
  async findAll(): Promise<Type[]> {
    return this.typeService.findAll()
  }

  @RoleLevel(20)
  @Get(":id")
  async findById(@Param("id", ParseIntPipe) id: number): Promise<Type> {
    return this.typeService.findById(id)
  }

  @RoleLevel(99)
  @Post()
  async create(@Body() dto: CreateOrUpdateTypeDto): Promise<void> {
    await this.typeService.create(dto)
  }

  @RoleLevel(99)
  @Patch(":id")
  async update(@Param("id", ParseIntPipe) id: number, @Body() dto: CreateOrUpdateTypeDto): Promise<void> {
    await this.typeService.update(id, dto)
  }

  // DELETE
}
