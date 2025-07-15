import { Controller, Get, Param, ParseIntPipe } from "@nestjs/common"
import { UserHasEventAndAbilityService } from "./userHasEventAndAbility.service"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
import { UserHasEventAndAbility } from "@prisma/client"

@Controller("userhaseventandhability")
export class UserHasEventAndAbilityController {
  constructor(private readonly userHasEventAndAbilityService: UserHasEventAndAbilityService) {}

  @RoleLevel(20)
  @Get(":id")
  async findAllByUser(@Param("id", ParseIntPipe) id: number): Promise<UserHasEventAndAbility[]> {
    return this.userHasEventAndAbilityService.findAllbyId(id)
  }
}
