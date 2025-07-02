import { Controller, Get, HttpException, HttpStatus, Param, ParseIntPipe } from "@nestjs/common"
import { UserHasEventAndAbilityService } from "./userhaseventandability.service"
import { ResponseObject } from "src/user/types"

@Controller("userhaseventandhability")
export class UserhaseventandhabilityController {
  constructor(private readonly userHasEventAndAbilityService: UserHasEventAndAbilityService) {}
  @Get(":id")
  async findAllById(@Param("id", ParseIntPipe) id: number) {
    const response: ResponseObject = await this.userHasEventAndAbilityService.findAllbyId(id)
    if (!response.success) throw new HttpException("Bad Request", HttpStatus.BAD_REQUEST)
    return response.data
  }
}
