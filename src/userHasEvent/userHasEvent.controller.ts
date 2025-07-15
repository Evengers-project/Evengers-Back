import { Controller, Get, Param, ParseIntPipe } from "@nestjs/common"
import { UserHasEventService } from "./userHasEvent.service"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
import { UserHasEvent } from "@prisma/client"

@Controller("userhasevent")
export class UserHasEventController {
  constructor(private readonly userHasEventService: UserHasEventService) {}

  @RoleLevel(20)
  @Get(":id")
  async findAllByUser(@Param("id", ParseIntPipe) id: number): Promise<UserHasEvent[]> {
    return this.userHasEventService.findAllByUser(id)
  }
}
