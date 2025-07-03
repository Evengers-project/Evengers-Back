import { Controller, Get, HttpException, HttpStatus, Param, ParseIntPipe } from "@nestjs/common"
import { ResponseObject } from "src/user/types"
import { UserHasEventService } from "./userhasevent.service"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"

@Controller("userhasevent")
export class UserHasEventController {
  constructor(private readonly userHasEventService: UserHasEventService) {}

  @RoleLevel(20)
  @Get(":id")
  async findAllByUser(@Param("id", ParseIntPipe) id: number) {
    const response: ResponseObject = await this.userHasEventService.findAllByUser(id)
    if (!response.success) throw new HttpException("Bad Request", HttpStatus.BAD_REQUEST)
    return response.data
  }
}
