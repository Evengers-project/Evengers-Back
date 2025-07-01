import { BadRequestException, Body, Controller, Get, NotFoundException, Param, ParseIntPipe, Patch, Post, Query, Req } from "@nestjs/common"
import { ProfileService } from "./profile.service"
import { Ability, Association, Profile, User } from "@prisma/client"
import { UserhasabilityService } from "src/userhasability/userhasability.service"
import { CheckOwnership } from "src/utils/decorators/role/check-ownership.decorator"
import { UpdateProfileDto } from "./dto/UpdateProfileDto"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
import { CreateProfileDto, CreateProfileDtoPayload } from "./dto/CreateProfileDto"
import { RequestWithPayload } from "src/auth/types"
import { ResponseObject } from "src/user/types"
import { AddressService } from "src/address/address.service"
import { UserhasassociationService } from "src/userhasassociation/userhasassociation.service"
import { AbilityService } from "src/ability/ability.service"
import { UserService } from "src/user/user.service"

@Controller("profile")
export class ProfileController {
  constructor(
    private readonly profileService: ProfileService,
    private readonly userHasAbilityService: UserhasabilityService,
    //private readonly addressService: AddressService,
    private readonly userHasAssociationService: UserhasassociationService,
    private readonly abilityService: AbilityService,
    private readonly userService: UserService,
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

  // @Get(":id")
  // async findByUserId(@Param("id") id: string): Promise<Profile> {
  //   if (isNaN(parseInt(id, 10))) throw new BadRequestException("invalid ID ")
  //   const profile = await this.profileService.findByUserId(Number(id))
  //   if (!profile.data) throw new NotFoundException(`User with id ${id} doesn't exist`)
  //   return profile.data
  // }

  @Get("available")
  async findAvailableUsersByEventIdAndAbilityId(
    @Query("eventId", ParseIntPipe) eventId: number,
    @Query("abilityId") abilityId?: number,
  ): Promise<{ users: (Profile & { averageScore: number })[] } | { users: Profile[] }> {
    const availableUsers = await this.profileService.findAvailableUsersByEvent(eventId)
    if (!availableUsers.success) throw new NotFoundException(`Event with id ${eventId} doesn't exist`)

    if (abilityId) {
      const ability = await this.abilityService.find(abilityId)
      if (!ability.data) throw new NotFoundException(`Ability with id ${abilityId} doesn't exist`)

      const usersWithScore = await Promise.all(
        availableUsers.data.map(async (UserProfile: Profile) => {
          const averageAbilityScore = await this.userHasAbilityService.findAverageScoreByAbilityByUserId(UserProfile.userId, abilityId)
          // Si la data correspond au bon user on garde le score sinon on retourne 0
          const averageScore = averageAbilityScore.data?.userId === UserProfile.userId ? Number(averageAbilityScore.data.averageScore) : 0
          return {
            ...UserProfile,
            averageScore: averageScore,
          }
        }),
      )
      // Tri décroissant par score : on affcihe d'abord l'utilisateur avec le meilleur score
      usersWithScore.sort((a, b) => b.averageScore - a.averageScore)
      return { users: usersWithScore }
    }
    return {
      users: availableUsers.data,
    }
  }

  @RoleLevel(21)
  @Get(":id")
  async findByUserId(@Param("id") userId: string): Promise<{ profile: Profile; abilities: Ability[]; associations: Partial<Association>[] }> {
    if (isNaN(parseInt(userId, 10))) throw new BadRequestException("invalid ID ")

    const user = await this.userService.findById(Number(userId))
    if (!user.data) {
      throw new NotFoundException(`User with id ${userId} doesn't exist`)
    }
    const profile = await this.profileService.findByUserId(Number(userId))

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
  async update(@Param("id") userId: string, @Body() body: UpdateProfileDto): Promise<void> {
    if (isNaN(parseInt(userId, 10))) throw new BadRequestException("invalid ID ")
    const profile = await this.profileService.findByUserId(Number(userId))
    if (!profile.success) throw new NotFoundException(`User with id ${userId} doesn't exist`)
    await this.profileService.updateByUserId(Number(userId), body)
  }
}
