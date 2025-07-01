import { BadRequestException, Body, Controller, Get, Post, UseGuards } from "@nestjs/common"
import { RoleService } from "./role.service"
import { CreateRoleDto } from "./dto/CreateRoleDto"
import { AuthGuard } from "src/auth/guard/auth.guard"
import { UpdateRoleDto } from "./dto/UpdateRoleDto"
import { Public } from "src/utils/decorators/auth/public.decorator"
import { ResponseObject } from "src/user/types"
import { Role } from "@prisma/client"

@Controller("admin/role")
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @Public()
  @Get()
  //@UseGuards(AuthGuard)
  async findAll(): Promise<Role[]> {
    const result = await this.roleService.findAll()
    if (!result.success) throw new BadRequestException(result.message)
    return result.data
  }

  @Public()
  @Post()
  //@UseGuards(AuthGuard)
  async create(@Body() dto: CreateRoleDto): Promise<void> {
    const result: ResponseObject = await this.roleService.create(dto)
    if (!result.success) throw new BadRequestException(result.message)
  }

  // @UseGuards(AuthGuard)
  // @Patch(":id")
  // async update(@Param("id", ParseIntPipe) id: number, @Body() data: UpdateRoleDto): Promise<{ message: string }> {
  //   const roleUpdated = await this.roleService.update(id, data)
  //   return { message: "Role updated successfully" }
  // }
}
