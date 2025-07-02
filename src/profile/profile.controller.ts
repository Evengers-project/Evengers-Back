import { BadRequestException, Body, Controller, Get, NotFoundException, Param, ParseIntPipe, Patch, Post, Put, Query, Req } from "@nestjs/common"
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
    private readonly addressService: AddressService,
    private readonly userHasAssociationService: UserhasassociationService,
    private readonly abilityService: AbilityService,
    private readonly userService: UserService,
  ) {}

  @Get()
  async findAll(): Promise<Profile[]> {
    const profiles = await this.profileService.findAll()
    if (!profiles.success) throw new BadRequestException()
    return profiles.data
  }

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
  async findByUserId(
    @Param("id", ParseIntPipe) userId: number,
  ): Promise<{ profile: Profile; abilities: Ability[]; associations: Partial<Association>[] }> {
    const user = await this.userService.findById(userId)
    if (!user.data) {
      throw new NotFoundException(`User with id ${userId} doesn't exist`)
    }
    const profile = await this.profileService.findByUserId(Number(userId))

    const abilities = await this.userHasAbilityService.findByUserId(Number(userId), true)

    const associations = await this.userHasAssociationService.findByUserId(Number(userId))

    return {
      ...profile.data,
      abilities: abilities.data,
      associations: associations.data,
    }
  }

  @Post()
  @RoleLevel(20)
  async create(@Body() createProfileDto: CreateProfileDto, @Req() req: RequestWithPayload): Promise<ResponseObject> {
    const { location, city, country, latitude, longitude, zipCode, ...new_data } = createProfileDto
    const dataAddress = await this.addressService.create({ location, city, country, latitude, longitude, zipCode })
    const data: Omit<CreateProfileDtoPayload, "location" | "city" | "country" | "latitude" | "longitude" | "zipCode"> = {
      ...new_data,
      userId: req.user.sub,
      addressId: dataAddress.data.id,
    }
    return await this.profileService.create(data)
  }

  @CheckOwnership("findByUserId", ProfileService)
  @Patch(":id")
  async update(@Param("id", ParseIntPipe) userId: number, @Body() body: UpdateProfileDto): Promise<void> {
    const profile = await this.profileService.findByUserId(userId)
    if (!profile.success) throw new NotFoundException(`User with id ${userId} doesn't exist`)
    await this.profileService.updateByUserId(Number(userId), body)
  }

  @Get(":id/abilities")
  async findAllAbilities(@Param("id", ParseIntPipe) userId: number, @Query("isChoosen") isChoosen: string) {
    const allAbilities = await this.abilityService.findAll() // toutes les ability
    const choosenAbilities = await this.userHasAbilityService.findByUserId(userId, true) // les ability choisies
    
    const allUserHasAbilities = await this.userHasAbilityService.findAllAbilitiesWithAverageScore(userId) // toutes les ability qui sont dans la table userHasAbility

    if (isChoosen === "true") {
      return choosenAbilities.data
      
    } else if (isChoosen === "false") {
      // Set des ids des compétences choisies pour viter les doublons
      const chosenIds = new Set(choosenAbilities.data.map((ua: { ability: { id: number } }) => ua.ability.id))
      
      //const notChoosenIds = new Set()
      
      // retourne toutes les abilities sauf celles choisies
      return allUserHasAbilities.data.filter((a: { abilityId: number }) => !chosenIds.has(a.abilityId))
    } else {
      throw new BadRequestException("Query isChoosen n'est pas défini")
    }
  }

  @Put(":id/abilities")
  async updateAbilities(@Param("id", ParseIntPipe) userId: number, @Body() body: UpdateProfileDto) {}
  // le body sera un tableau
}
