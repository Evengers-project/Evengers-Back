import { Body, Controller, Get, Param, Patch, Post, UseGuards } from "@nestjs/common"
import { RoleService } from "./role.service"
import { CreateRoleDto } from "./dto/CreateRoleDto"
import { AuthGuard } from "src/auth/guard/auth.guard"
import { UpdateRoleDto } from "./dto/UpdateRoleDto"
import { AdminGuard } from "src/auth/guard/admin.guard"
import { Role } from "@prisma/client"

@Controller("role")
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @UseGuards(AuthGuard, AdminGuard)
  @Post("/")
  async create(@Body() body: CreateRoleDto): Promise<{ message: string }> {
    const role = await this.roleService.create(body)
    return { message: `Role ${body.name} created successfully` }
  }

  @Get("/all")
  async getAll(): Promise<{ roles: Role[] }> {
    return { roles: await this.roleService.getAll() }
  }

  @UseGuards(AuthGuard, AdminGuard)
  @Patch(":id")
  async update(@Param("id") id: string, @Body() data: UpdateRoleDto): Promise<{ message: string }> {
    const roleUpdated = await this.roleService.update(Number(id), data)
    return { message: "Role updated successfully" }
  }
}
