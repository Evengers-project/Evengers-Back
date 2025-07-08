import {
  BadRequestException,
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  ParseArrayPipe,
  ParseEnumPipe,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  Query,
  Req,
} from "@nestjs/common"
import { ProfileService } from "./profile.service"
import { Ability, Association, Profile } from "@prisma/client"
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
import { FilterProfileDto } from "src/event/dto.ts/FilterProfileDto"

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

  @RoleLevel(20)
  @Get()
  async findAll(@Query() filter: FilterProfileDto): Promise<Profile[]> {
    const profiles = await this.profileService.findAll(filter)
    if (!profiles.success) throw new BadRequestException()
    return profiles.data
  }

  @RoleLevel(70)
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

  @RoleLevel(20)
  @Get(":id")
  async findByUserId(
    @Param("id", ParseIntPipe) userId: number,
  ): Promise<{ profile: Profile; abilities: Ability[]; associations: Partial<Association>[] }> {
    const user = await this.userService.findById(userId)
    if (!user.data) {
      throw new NotFoundException(`User with id ${userId} doesn't exist`)
    }
    const profile = await this.profileService.findByUserId(Number(userId))

    const choosenAbilities = await this.userHasAbilityService.findByUserId(Number(userId), true)

    const associations = await this.userHasAssociationService.findByUserId(Number(userId))

    const address = await this.addressService.find(profile.data.addressId)

    return {
      ...profile.data,
      address: address.data,
      abilities: choosenAbilities.data,
      associations: associations.data,
    }
  }

  @RoleLevel(20)
  @Post()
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

  @RoleLevel(20)
  @CheckOwnership("findByUserId", ProfileService)
  @Patch(":id")
  async update(@Param("id", ParseIntPipe) userId: number, @Body() body: UpdateProfileDto): Promise<void> {
    const profile = await this.profileService.findByUserId(userId)
    if (!profile.success) throw new NotFoundException(`User with id ${userId} doesn't exist`)

    const { address, ...profileData } = body

    await this.profileService.updateByUserId(Number(userId), profileData) // Maj profil (sans adresse)
    // Maj adresse seulement
    if (address && profile.data.addressId) {
      await this.addressService.update(profile.data.addressId, address)
    }
  }

  @RoleLevel(20)
  @Get(":id/abilities")
  async findAllAbilitiesWithScoreByUserId(@Param("id", ParseIntPipe) userId: string) {
    const allAbilities = await this.abilityService.finAllAbilitiesWithAverageScoreByUserId(Number(userId))
    const sortedAbilities = allAbilities.data.sort((a: { averageScore: number }, b: { averageScore: number }) => b.averageScore - a.averageScore)
    return sortedAbilities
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
}
