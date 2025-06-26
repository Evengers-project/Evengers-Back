import { BadRequestException, Controller, Get, NotFoundException, Param, Patch } from "@nestjs/common"
import { ProfileService } from "./profile.service"
import { Profile } from "@prisma/client"

@Controller("profile")
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Get()
  async findAll(): Promise<Profile[]> {
    const profiles = await this.profileService.findAll()
    if (!profiles.success) throw new BadRequestException()
    return profiles.data
  }

  @Get(":id")
  async findByUserId(@Param("id") id: string): Promise<Profile> {
    if (isNaN(parseInt(id, 10))) throw new BadRequestException("invalid ID ")
    const profile = await this.profileService.findByUserId(Number(id))
    if (!profile.data) throw new NotFoundException(`User with id ${id} doesn't exist`)
    return profile.data
  }

  // @Patch(":id")
  // async update(@Param("id") id: string): Promise<{ message: string }> {
  //   if (isNaN(parseInt(id, 10))) throw new BadRequestException("invalid ID ")
  //   const profile = await this.profileService.findByUserId(Number(id))
  //   if (!profile.success) throw new NotFoundException(`User with id ${id} doesn't exist`)
  //   return { message: profile.message }
  // }
}
