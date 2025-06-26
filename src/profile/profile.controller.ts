import { BadRequestException, Body, Controller, Get, NotFoundException, Param, Patch } from "@nestjs/common"
import { ProfileService } from "./profile.service"
import { Ability, Association, Profile } from "@prisma/client"
import { UserhasabilityService } from "src/userhasability/userhasability.service"
import { CheckOwnership } from "src/utils/decorators/role/check-ownership.decorator"
import { UpdateProfileDto } from "./dto/UpdateProfileDto"
import { UserhasassociationService } from "src/userhasassociation/userhasassociation.service"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"

@Controller("profile")
export class ProfileController {
  constructor(
    private readonly profileService: ProfileService,
    private readonly userHasAbilityService: UserhasabilityService,
    private readonly userHasAssociationService: UserhasassociationService,
  ) {}

  @Get()
  async findAll(): Promise<Profile[]> {
    const profiles = await this.profileService.findAll()
    if (!profiles.success) throw new BadRequestException()
    return profiles.data
  }

  // @Get(":id")
  // async findByUserId(@Param("id") id: string): Promise<Profile> {
  //   if (isNaN(parseInt(id, 10))) throw new BadRequestException("invalid ID ")
  //   const profile = await this.profileService.findByUserId(Number(id))
  //   if (!profile.data) throw new NotFoundException(`User with id ${id} doesn't exist`)
  //   return profile.data
  // }

  @RoleLevel(21)
  @Get(":id")
  async findByUserId(@Param("id") userId: string): Promise<{ profile: Profile; abilities: Ability[], associations: Partial<Association>[] }> {
    if (isNaN(parseInt(userId, 10))) throw new BadRequestException("invalid ID ")

    const profile = await this.profileService.findByUserId(Number(userId))
    if (!profile.data) {
      throw new NotFoundException(`User with id ${userId} doesn't exist`)
    }

    const abilities = await this.userHasAbilityService.findByUserId(Number(userId))

    const associations = await this.userHasAssociationService.findByUserId(Number(userId))

    return {
      ...profile.data,
      abilities: abilities.data,
      associations: associations.data,
    }
  }

  @CheckOwnership("findByUserId", ProfileService)
  @Patch(":id")
  async update(@Param("id") userId: string, @Body() body: UpdateProfileDto ): Promise<void> {
    if (isNaN(parseInt(userId, 10))) throw new BadRequestException("invalid ID ")
    const profile = await this.profileService.findByUserId(Number(userId))
    if (!profile.success) throw new NotFoundException(`User with id ${userId} doesn't exist`)
    await this.profileService.updateByUserId(Number(userId), body)
  }
}
