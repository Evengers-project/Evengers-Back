import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post } from "@nestjs/common"
import { RoleService } from "./role.service"
import { CreateRoleDto } from "./dto/CreateRoleDto"
import { Role } from "@prisma/client"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
import { UpdateRoleDto } from "./dto/UpdateRoleDto"

@Controller("role")
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @RoleLevel(20)
  @Get()
  async findAll(): Promise<Role[]> {
    return this.roleService.findAll()
  }

  @RoleLevel(20)
  @Get(":id")
  async findById(@Param("id", ParseIntPipe) id: number): Promise<Role> {
    return this.roleService.findById(id)
  }

  @RoleLevel(99)
  @Post()
  async create(@Body() dto: CreateRoleDto): Promise<void> {
    await this.roleService.create(dto)
  }

  @RoleLevel(99)
  @Patch(":id")
  async update(@Param("id", ParseIntPipe) id: number, @Body() dto: UpdateRoleDto): Promise<void> {
    await this.roleService.update(id, dto)
  }

  // DELETE
}
