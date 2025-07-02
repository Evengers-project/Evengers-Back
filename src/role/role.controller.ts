import { BadRequestException, Body, Controller, Get, Post } from "@nestjs/common"
import { RoleService } from "./role.service"
import { CreateRoleDto } from "./dto/CreateRoleDto"
import { ResponseObject } from "src/user/types"
import { Role } from "@prisma/client"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"

@Controller("role")
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @RoleLevel(99)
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

  // @UseGuards(AuthGuard)
  // @Patch(":id")
  // async update(@Param("id", ParseIntPipe) id: number, @Body() data: UpdateRoleDto): Promise<{ message: string }> {
  //   const roleUpdated = await this.roleService.update(id, data)
  //   return { message: "Role updated successfully" }
  // }
}
