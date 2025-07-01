import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, UseGuards } from "@nestjs/common"
import { RoleService } from "./role.service"
import { CreateRoleDto } from "./dto/CreateRoleDto"
import { AuthGuard } from "src/auth/guard/auth.guard"
import { UpdateRoleDto } from "./dto/UpdateRoleDto"
import { Role } from "@prisma/client"

@Controller("role")
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @Get("/all")
  async getAll(): Promise<{ roles: Role[] }> {
    return { roles: await this.roleService.findAll() }
  }

  @UseGuards(AuthGuard)
  @Post("/")
  async create(@Body() body: CreateRoleDto): Promise<{ message: string }> {
    const role = await this.roleService.create(body)
    return { message: `Role ${body.name} created successfully` }
  }

  @UseGuards(AuthGuard)
  @Patch(":id")
  async update(@Param("id", ParseIntPipe) id: number, @Body() data: UpdateRoleDto): Promise<{ message: string }> {
    const roleUpdated = await this.roleService.update(id, data)
    return { message: "Role updated successfully" }
  }
}
