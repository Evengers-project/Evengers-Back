import { Body, Controller, Post } from "@nestjs/common"
import { RoleService } from "./role.service"
import { RoleCreateDto } from "./dto/role_create.dto"
import { Role } from "@prisma/client"

@Controller("role")
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @Post()
  async create(@Body() body: RoleCreateDto): Promise<Role | null> {
    return this.roleService.create(body)
  }
}
