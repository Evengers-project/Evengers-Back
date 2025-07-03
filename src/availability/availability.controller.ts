import { Controller, Get, Post, Body, Patch, Param, Delete, Req, ParseIntPipe } from "@nestjs/common"
import { AvailabilityService } from "./availability.service"
import { CreateAvailabilityDto, CreateAvailabilityDtoPayload } from "./dto/CreateAvailability.dto"
import { RequestWithPayload } from "src/auth/types"
import { CheckOwnership } from "src/utils/decorators/role/check-ownership.decorator"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
@Controller("availability")
export class AvailabilityController {
  constructor(private readonly availabilityService: AvailabilityService) {}

  @RoleLevel(20)
  @Get(":id")
  async findOne(@Param("id", ParseIntPipe) id: number) {
    return this.availabilityService.findOne(id)
  }

  @RoleLevel(20)
  @Get()
  findAll() {
    return this.availabilityService.findAll()
  }

  @RoleLevel(20)
  @Post()
  async create(@Body() createAvailabilityDto: CreateAvailabilityDto, @Req() req: RequestWithPayload): Promise<void> {
    const data: CreateAvailabilityDtoPayload = {
      ...createAvailabilityDto,
      userId: req.user.sub,
    }
    await this.availabilityService.create(data)
  }

  @RoleLevel(20)
  @CheckOwnership("findOne", AvailabilityService)
  @Delete(":id")
  async remove(@Param("id", ParseIntPipe) id: number) {
    await this.availabilityService.remove(id)
  }
}
