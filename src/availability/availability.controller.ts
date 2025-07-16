import { Controller, Get, Post, Body, Param, Delete, Req, ParseIntPipe } from "@nestjs/common"
import { AvailabilityService } from "./availability.service"
import { CreateAvailabilityDto, CreateAvailabilityDtoPayload } from "./dto/CreateAvailability.dto"
import { RequestWithPayload } from "src/auth/types"
import { CheckOwnership } from "src/utils/decorators/role/check-ownership.decorator"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
import { Availability } from "@prisma/client"

@Controller("availability")
export class AvailabilityController {
  constructor(private readonly availabilityService: AvailabilityService) {}

  // FIND ALL

  @RoleLevel(20)
  @Get(":id")
  async findOne(@Param("id", ParseIntPipe) id: number): Promise<Availability> {
    return this.availabilityService.findOne(id)
  }

  @RoleLevel(20)
  @Post()
  async create(@Body() createAvailabilityDto: CreateAvailabilityDto, @Req() req: RequestWithPayload): Promise<Availability> {
    const data: CreateAvailabilityDtoPayload = {
      ...createAvailabilityDto,
      userId: req.user.sub,
    }
    return this.availabilityService.create(data)
  }

  // UPDATE

  @RoleLevel(20)
  @CheckOwnership("findOne", AvailabilityService)
  @Delete(":id")
  async remove(@Param("id", ParseIntPipe) id: number) {
    await this.availabilityService.remove(id)
  }
}
