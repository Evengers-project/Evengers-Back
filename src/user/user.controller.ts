import { Body, Controller, Get, Param, ParseIntPipe, Patch } from "@nestjs/common"
import { UserService } from "./user.service"
import { User } from "@prisma/client"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
import { UserDto } from "./dto/UserDto"

@Controller("user")
export class UserController {
  constructor(private readonly userService: UserService) {}

  // FIND ALL

  @RoleLevel(20)
  @Get(":id")
  async findById(@Param("id", ParseIntPipe) id: number): Promise<User> {
    return this.userService.findById(id)
  }

  // CREATE

  @RoleLevel(10)
  @Patch(":id")
  async update(@Param("id", ParseIntPipe) id: number, @Body() data: Partial<UserDto>): Promise<void> {
    return this.userService.update(data, id)
  }

  // DELETE
}
