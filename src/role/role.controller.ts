import { Body, Controller, Get, Param, Patch, Post, UseGuards } from "@nestjs/common"
import { RoleService } from "./role.service"
import { CreateRoleDto } from "./dto/CreateRoleDto"
import { ResponseInterface } from "src/ResponseInterface"
import { AdminGuard, AuthGuard } from "src/auth/auth.guard"
import { UpdateRoleDto } from "./dto/UpdateRoleDto"

@Controller("role")
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @UseGuards(AuthGuard, AdminGuard)
  @Post("/")
  async create(@Body() body: CreateRoleDto): Promise<ResponseInterface> {
    const role = await this.roleService.create(body)
    return { message: `Role ${body.name} created successfully` }
  }

  @Get("/all")
  async getAll(): Promise<ResponseInterface> {
    return { roles: await this.roleService.getAll() }
  }

  @UseGuards(AuthGuard, AdminGuard)
  @Patch(":id")
  async update(@Param("id") id: string, @Body() data: UpdateRoleDto): Promise<ResponseInterface> {
    const roleUpdated = await this.roleService.update(Number(id), data)
    return { message: "Role updated successfully" }
  }
}
