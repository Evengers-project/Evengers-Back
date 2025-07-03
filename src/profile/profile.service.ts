import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { CreateProfileDtoPayload } from "./dto/CreateProfileDto"
import { ResponseObject } from "src/user/types"
import { Prisma } from "@prisma/client"
import { UpdateProfileDto } from "./dto/UpdateProfileDto"
import { EventService } from "src/event/event.service"
import { FilterProfileDto } from "src/event/dto.ts/FilterProfileDto"

@Injectable()
export class ProfileService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly eventService: EventService,
  ) {}

  async findAll(filter?: FilterProfileDto): Promise<ResponseObject> {
    try {
      const profiles = await this.prisma.profile.findMany({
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
      })
      return { success: true, data: profiles }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async findByUserId(userId: number): Promise<ResponseObject> {
    try {
      const profile = await this.prisma.profile.findUnique({ where: { userId } })
      return { success: true, data: profile }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async findAvailableUsersByEvent(eventId: number): Promise<ResponseObject> {
    try {
      const event = await this.eventService.findById(eventId)

      const availableProfileUser = await this.prisma.profile.findMany({
        where: {
          user: {
            availabilities: {
              some: {
                startDate: { lte: event.data.startDate },
                endDate: { gte: event.data.endDate },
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
      return { success: true, data: availableProfileUser }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async create(data: Omit<CreateProfileDtoPayload, "location" | "city" | "country" | "latitude" | "longitude" | "zipCode">) {
    try {
      const { userId, addressId, ...new_data } = data
      await this.prisma.profile.create({
        data: {
          ...new_data,
          address: { connect: { id: addressId } },
          user: { connect: { id: userId } },
        },
      })
      return { success: true, message: "profil ajoutée à l'utilisateur" }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async update(params: { where: Prisma.ProfileWhereUniqueInput; data: UpdateProfileDto }): Promise<ResponseObject> {
    try {
      const { where, data } = params
      await this.prisma.profile.update({ where, data })
      return { success: true, message: "Profile updated succesfully" }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async updateByUserId(userId: number, data: UpdateProfileDto): Promise<ResponseObject> {
    try {
      await this.prisma.profile.update({
        where: { userId },
        data,
      })
      return { success: true, message: "Profile updated successfully" }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
}
