import { BadRequestException, Body, Controller, Get, Post, Type } from "@nestjs/common"
import { ResponseObject } from "src/user/types"
import { CreateTypeDto } from "./dto/CreateTypeDto"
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
  async create(@Body() dto: CreateTypeDto): Promise<void> {
    const result: ResponseObject = await this.typeService.create(dto)
    if (!result.success) throw new BadRequestException(result.message)
  }
}
