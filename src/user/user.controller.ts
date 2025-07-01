import { Controller, Get, HttpException, HttpStatus, Param } from "@nestjs/common"
import { UserService } from "./user.service"
import { User } from "@prisma/client"

@Controller("user")
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get(":id")
  async findById(@Param("id") id: string): Promise<User> {
    const user = await this.userService.findById(Number(id))
    if (!user.success) throw new HttpException(`No user with id ${id}`, HttpStatus.NOT_FOUND)
    return user.data
  }
}
