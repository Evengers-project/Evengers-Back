import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { CreateProfileDtoPayload } from "./dto/CreateProfileDto"
import { Event, Profile } from "@prisma/client"
import { UpdateProfileDto } from "./dto/UpdateProfileDto"
import { FilterProfileDto } from "src/event/dto.ts/FilterProfileDto"

@Injectable()
export class ProfileService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(filter?: FilterProfileDto): Promise<Profile[]> {
    return this.prisma.profile.findMany({
      orderBy: {
        lastname: filter?.orderBy,
      },
      where: {
        user: {
          roleId: {
            in: filter?.role,
          },
        },
      },
      include: {
        user: {
          select: { role: true },
        },
      },
    })
  }

  async findByUserId(userId: number): Promise<Profile> {
    return this.prisma.profile.findUniqueOrThrow({ where: { userId } })
  }

  async findAvailableUsersByEvent(event: Event): Promise<Pick<Profile, "userId" | "firstname" | "lastname">[]> {
    return this.prisma.profile.findMany({
      where: {
        user: {
          availabilities: {
            some: {
              startDate: { lte: event.startDate },
              endDate: { gte: event.endDate },
            },
          },
        },
      },
      select: {
        userId: true,
        firstname: true,
        lastname: true,
      },
    })
  }

  async create(
    data: Omit<CreateProfileDtoPayload, "location" | "city" | "country" | "latitude" | "longitude" | "zipCode" | "associationId">,
  ): Promise<void> {
    const { userId, addressId, ...new_data } = data
    console.log("🚀 ~ ProfileService ~ addressId:", addressId)
    console.log("🚀 ~ ProfileService ~ userId:", userId)
    await this.prisma.profile.create({
      data: {
        ...new_data,
        address: { connect: { id: addressId } },
        user: { connect: { id: userId } },
      },
    })
  }

  async updateByUserId(userId: number, data: UpdateProfileDto): Promise<void> {
    const { address, ...profileData } = data
    await this.prisma.profile.update({
      where: { userId },
      data: profileData,
    })
  }

  // DELETE
}
