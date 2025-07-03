import { Controller, Get, HttpException, HttpStatus, Param, ParseIntPipe } from "@nestjs/common"
import { UserHasEventAndAbilityService } from "./userhaseventandability.service"
import { ResponseObject } from "src/user/types"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"

@Controller("userhaseventandhability")
export class UserhaseventandhabilityController {
  constructor(private readonly userHasEventAndAbilityService: UserHasEventAndAbilityService) {}

  @RoleLevel(20)
  @Get(":id")
  async findAllByUser(@Param("id", ParseIntPipe) id: number) {
    const response: ResponseObject = await this.userHasEventAndAbilityService.findAllbyId(id)
    if (!response.success) throw new HttpException("Bad Request", HttpStatus.BAD_REQUEST)
    return response.data
  }
}
