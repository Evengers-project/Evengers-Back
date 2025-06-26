import { Controller, Get, Post, Body, Patch, Param, Delete, Req, ParseIntPipe } from "@nestjs/common"
import { AvailabilityService } from "./availability.service"
import { CreateAvailabilityDto, CreateAvailabilityDtoPayload } from "./dto/create-availability.dto"
import { UpdateAvailabilityDto } from "./dto/update-availability.dto"
import { UserService } from "src/user/user.service"
import { RequestWithPayload } from "src/auth/types"
import { CheckOwnership } from "src/utils/decorators/role/check-ownership.decorator"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
@Controller("availability")
export class AvailabilityController {
  constructor(
    private readonly availabilityService: AvailabilityService,
    private readonly userService: UserService,
  ) {}

  @Post()
  @RoleLevel(20)
  async create(@Body() createAvailabilityDto: CreateAvailabilityDto, @Req() req: RequestWithPayload): Promise<void> {
    const data: CreateAvailabilityDtoPayload = {
      ...createAvailabilityDto,
      userId: req.user.sub,
    }
    await this.availabilityService.create(data)
  }

  @Get()
  findAll() {
    return this.availabilityService.findAll()
  }

  @Get(":id")
  async findOne(@Param("id", ParseIntPipe) id: number) {
    return this.availabilityService.findOne(id)
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() updateAvailabilityDto: UpdateAvailabilityDto) {
    return this.availabilityService.update(+id, updateAvailabilityDto)
  }

  @Delete(":id")
  @CheckOwnership("findOne", AvailabilityService)
  @RoleLevel(20)
  async remove(@Param("id", ParseIntPipe) id: number) {
    await this.availabilityService.remove(id)
  }
}
