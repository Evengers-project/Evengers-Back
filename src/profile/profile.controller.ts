import { BadRequestException, Body, Controller, Get, NotFoundException, Param, Patch, Post, Req } from "@nestjs/common"
import { ProfileService } from "./profile.service"
import { Ability, Profile } from "@prisma/client"
import { UserhasabilityService } from "src/userhasability/userhasability.service"
import { CheckOwnership } from "src/utils/decorators/role/check-ownership.decorator"
import { UpdateProfileDto } from "./dto/UpdateProfileDto"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
import { CreateProfileDto, CreateProfileDtoPayload } from "./dto/CreateProfileDto"
import { RequestWithPayload } from "src/auth/types"
import { ResponseObject } from "src/user/types"
import { AddressService } from "src/address/address.service"

@Controller("profile")
export class ProfileController {
  constructor(
    private readonly profileService: ProfileService,
    private readonly userHasAbilityService: UserhasabilityService,
    //private readonly addressService: AddressService,
  ) {}

  @Post()
  @RoleLevel(20)
  async create(@Body() createProfileDto: CreateProfileDto, @Req() req: RequestWithPayload): Promise<ResponseObject> {
    //await this.addressService.
    const data: CreateProfileDtoPayload = {
      ...createProfileDto,
      userId: req.user.sub,
    }
    return await this.profileService.create(data)
  }

  @Get()
  async findAll(): Promise<Profile[]> {
    const profiles = await this.profileService.findAll()
    if (!profiles.success) throw new BadRequestException()
    return profiles.data
  }

  @Get(":id")
  async findByUserId(@Param("id") userId: string): Promise<{ profile: Profile; abilities: Ability[] }> {
    if (isNaN(parseInt(userId, 10))) throw new BadRequestException("invalid ID ")

    const profile = await this.profileService.findByUserId(Number(userId))
    if (!profile.data) {
      throw new NotFoundException(`User with id ${userId} doesn't exist`)
    }

    const abilities = await this.userHasAbilityService.findByUserId(Number(userId))

    return {
      ...profile.data,
      abilities: abilities.data,
    }
  }

  @CheckOwnership("findByUserId", ProfileService)
  @Patch(":id")
  async update(@Param("id") userId: string, @Body() body: UpdateProfileDto): Promise<void> {
    if (isNaN(parseInt(userId, 10))) throw new BadRequestException("invalid ID ")
    const profile = await this.profileService.findByUserId(Number(userId))
    if (!profile.success) throw new NotFoundException(`User with id ${userId} doesn't exist`)
    await this.profileService.updateByUserId(Number(userId), body)
  }
}
