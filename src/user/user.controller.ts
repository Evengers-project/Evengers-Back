import { Controller, Get, HttpException, HttpStatus, Param, ParseIntPipe } from "@nestjs/common"
import { UserService } from "./user.service"
import { User } from "@prisma/client"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"

@Controller("user")
export class UserController {
  constructor(private readonly userService: UserService) {}

  @RoleLevel(20)
  @Get(":id")
  async findById(@Param("id", ParseIntPipe) id: number): Promise<User> {
    const user = await this.userService.findById(id)
    if (!user.success) throw new HttpException(`No user with id ${id}`, HttpStatus.NOT_FOUND)
    return user.data
  }
}
