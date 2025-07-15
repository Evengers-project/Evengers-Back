import { Controller, Get, Param, ParseIntPipe } from "@nestjs/common"
import { UserService } from "./user.service"
import { User } from "@prisma/client"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"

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

  // UPDATE

  // DELETE
}
