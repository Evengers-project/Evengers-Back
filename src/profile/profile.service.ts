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

  async findAvailableUsersByEvent(event: Event): Promise<(Pick<Profile, "userId" | "firstname" | "lastname"> & { availabilityId: number | null })[]> {
    const profiles = await this.prisma.profile.findMany({
      where: {
        user: {
          availabilities: {
            some: {
              startDate: { lte: event.startDate },
              endDate: { gte: event.endDate },
            },
          },
          // Exclure les users qui ont déjà une assignation sur la date de l'évènement
          userHasEventAndAbilities: {
            none: {
              availability: {
                startDate: { lte: event.startDate },
                endDate: { gte: event.endDate },
              },
            },
          },
        },
      },
      select: {
        userId: true,
        firstname: true,
        lastname: true,
        user: {
          select: {
            availabilities: {
              where: {
                startDate: { lte: event.startDate },
                endDate: { gte: event.endDate },
              },
              select: {
                id: true,
              },
              take: 1,
            },
          },
        },
      },
    })

    return profiles.map((profile) => ({
      userId: profile.userId,
      firstname: profile.firstname,
      lastname: profile.lastname,
      availabilityId: profile.user.availabilities[0]?.id ?? null,
    }))
  }

  async create(
    data: Omit<CreateProfileDtoPayload, "location" | "city" | "country" | "latitude" | "longitude" | "zipCode" | "associationId">,
  ): Promise<void> {
    const { userId, addressId, ...new_data } = data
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
