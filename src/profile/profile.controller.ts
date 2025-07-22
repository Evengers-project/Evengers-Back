import { BadRequestException, Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Put, Query, Req } from "@nestjs/common"
import { ProfileService } from "./profile.service"
import { Ability, Address, Profile, Role, User, UserHasAbility } from "@prisma/client"
import { UserHasAbilityService } from "src/userHasAbility/userHasAbility.service"
import { CheckOwnership } from "src/utils/decorators/role/check-ownership.decorator"
import { UpdateProfileDto } from "./dto/UpdateProfileDto"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
import { CreateProfileDto, CreateProfileDtoPayload } from "./dto/CreateProfileDto"
import { RequestWithPayload } from "src/auth/types"
import { AddressService } from "src/address/address.service"
import { UserHasAssociationService } from "src/userHasAssociation/userHasAssociation.service"
import { AbilityService } from "src/ability/ability.service"
import { UserService } from "src/user/user.service"
import { FilterProfileDto } from "src/event/dto.ts/FilterProfileDto"
import { EventService } from "src/event/event.service"
import { ProfileWithOptionalScore } from "./type"
import { AssociationSummary } from "src/userHasAssociation/types"
import { RoleService } from "src/role/role.service"

@Controller("profile")
export class ProfileController {
  constructor(
    private readonly profileService: ProfileService,
    private readonly userHasAbilityService: UserHasAbilityService,
    private readonly addressService: AddressService,
    private readonly userHasAssociationService: UserHasAssociationService,
    private readonly abilityService: AbilityService,
    private readonly userService: UserService,
    private readonly eventService: EventService,
    private readonly roleService: RoleService,
  ) {}

  @RoleLevel(20)
  @Get()
  async findAll(@Query() filter: FilterProfileDto): Promise<Profile[]> {
    return this.profileService.findAll(filter)
  }

  @RoleLevel(70)
  @Get("available")
  async findAvailableUsersByEventIdAndAbilityId(
    @Query("eventId", ParseIntPipe) eventId: number,
    @Query("abilityId") abilityId?: number,
  ): Promise<{ users: ProfileWithOptionalScore[] }> {
    const event = await this.eventService.findById(eventId)
    const availableUsers = await this.profileService.findAvailableUsersByEvent(event)

    let users: ProfileWithOptionalScore[] = availableUsers

    if (abilityId) {
      await this.abilityService.findById(abilityId)
      const usersWithScore = await Promise.all(
        availableUsers.map(async (user: Pick<Profile, "userId" | "firstname" | "lastname">) => {
          const abilityScoreResult = await this.userHasAbilityService.findAverageScoreByAbilityByUserId(user.userId, abilityId)
          const averageScore = abilityScoreResult && abilityScoreResult.userId === user.userId ? Number(abilityScoreResult.averageScore) : 0
          return {
            ...user,
            averageScore,
          }
        }),
      )
      usersWithScore.sort((a, b) => b.averageScore - a.averageScore)
      users = usersWithScore
    }

    return { users }
  }

  @RoleLevel(20)
  @Get("payload")
  async findByPayload(@Req() req: RequestWithPayload): Promise<{
    user: User
    profile: Profile
    address: Address
    abilities: Omit<UserHasAbility, "userId" | "abilityId" | "isChoosen">[]
    associations: AssociationSummary[]
    role: Role
  }> {
    const user = await this.userService.findById(req.user.sub)

    const profile = await this.profileService.findByUserId(req.user.sub)

    const choosenAbilities = await this.userHasAbilityService.findByUserId(req.user.sub, true)

    const associations = await this.userHasAssociationService.findByUserId(req.user.sub)

    const address = await this.addressService.find(profile.addressId)

    const role = await this.roleService.findByLevel(req.user.level)
    return {
      user: user,
      profile: profile,
      address: address,
      abilities: choosenAbilities,
      associations: associations,
      role: role,
    }
  }

  @RoleLevel(20)
  @Get(":id")
  async findByUserId(@Param("id", ParseIntPipe) userId: number): Promise<{
    user: User
    profile: Profile
    globalScore: number
    role: Role
    address: Address
    abilities: Omit<UserHasAbility, "userId" | "abilityId" | "isChoosen">[]
    associations: AssociationSummary[]
  }> {
    const user = await this.userService.findById(userId)

    const profile = await this.profileService.findByUserId(userId)

    const globalScore = await this.userHasAbilityService.findGlobalScoreByUserId(userId)

    const choosenAbilities = await this.userHasAbilityService.findByUserId(userId, true)

    const associations = await this.userHasAssociationService.findByUserId(userId)

    const address = await this.addressService.find(profile.addressId)

    const role = await this.roleService.findById(user.roleId)

    return {
      user: user,
      profile: profile,
      globalScore: globalScore,
      role: role,
      address: address,
      abilities: choosenAbilities,
      associations: associations,
    }
  }

  @RoleLevel(20)
  @Get(":id/abilities")
  async findAllAbilitiesWithScoreByUserId(@Param("id", ParseIntPipe) userId: number): Promise<Ability[]> {
    const allAbilities = await this.abilityService.findAllAbilitiesWithAverageScoreByUserId(userId)
    const sortedAbilities = allAbilities.sort((a: { averageScore: number }, b: { averageScore: number }) => b.averageScore - a.averageScore)
    return sortedAbilities
  }

  @RoleLevel(20)
  @Post()
  async create(@Body() createProfileDto: CreateProfileDto, @Req() req: RequestWithPayload): Promise<void> {
    const { location, city, country, latitude, longitude, zipCode, associations, ...new_data } = createProfileDto
    const dataAddress = await this.addressService.create({ location, city, country, latitude, longitude, zipCode })
    const data: Omit<CreateProfileDtoPayload, "location" | "city" | "country" | "latitude" | "longitude" | "zipCode" | "associations"> = {
      ...new_data,
      userId: req.user.sub,
      addressId: dataAddress.id,
    }
    await this.profileService.create(data)
    await this.userHasAssociationService.create({ userId: req.user.sub, associationsId: associations })
  }

  @RoleLevel(20)
  @CheckOwnership("findByUserId", ProfileService)
  @Put(":id")
  async update(@Param("id", ParseIntPipe) userId: number, @Body() body: UpdateProfileDto): Promise<void> {
    const profile = await this.profileService.findByUserId(userId)
    const { address, email, associations, ...profileData } = body

    await this.profileService.updateByUserId(userId, profileData) // Maj profil (sans adresse)
    // Maj adresse seulement
    if (address && profile.addressId) await this.addressService.update(profile.addressId, address)
    if (email) await this.userService.update({ email }, profile.userId)
    if (associations) await this.userHasAssociationService.create({ userId, associationsId: associations })
  }

  @RoleLevel(20)
  @CheckOwnership("findByUserId", ProfileService)
  @Put(":id/abilities")
  async updateAbilities(@Param("id", ParseIntPipe) userId: number, @Body() abilityIds: number[]): Promise<void> {
    if (abilityIds.length < 1 || abilityIds.length > 3) {
      throw new BadRequestException("You must select between 1 and 3 abilities")
    }

    // Mettre toutes les ability à isChoosen=false
    await this.userHasAbilityService.updateManyIsChoosenByUser(userId, false)

    // Pour chaque abilityId choisi, faire un upsert (create ou update)
    await Promise.all(
      abilityIds.map(async (abilityId: number) => {
        await this.userHasAbilityService.upsert({
          userId,
          abilityId,
          averageScore: 0,
          isChoosen: true,
        })
      }),
    )
  }

  // DELETE
}
