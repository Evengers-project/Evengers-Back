import { BadRequestException, Body, Controller, Get, Param, ParseIntPipe, Patch, Post } from "@nestjs/common"
import { RoleService } from "./role.service"
import { CreateRoleDto } from "./dto/CreateRoleDto"
import { ResponseObject } from "src/user/types"
import { Role } from "@prisma/client"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
import { UpdateRoleDto } from "./dto/UpdateRoleDto"

@Controller("role")
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @RoleLevel(20)
  @Get()
  async findAll(): Promise<Role[]> {
    const result = await this.roleService.findAll()
    if (!result.success) throw new BadRequestException(result.message)
    return result.data
  }

  @RoleLevel(99)
  @Post()
  async create(@Body() dto: CreateRoleDto): Promise<void> {
    const result: ResponseObject = await this.roleService.create(dto)
    if (!result.success) throw new BadRequestException(result.message)
  }

  @RoleLevel(99)
  @Patch(":id")
  async update(@Param("id", ParseIntPipe) id: number, @Body() dto: UpdateRoleDto): Promise<void> {
    const result: ResponseObject = await this.roleService.update(id, dto)
    if (!result.success) throw new BadRequestException(result.message)
    return result.data
  }
}
