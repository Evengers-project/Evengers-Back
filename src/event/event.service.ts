import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { ResponseObject } from "src/user/types"
import { CreateEventDto } from "./dto.ts/CreateEventDto"
import { UpdateEventDto } from "./dto.ts/UpdateEventDto"

@Injectable()
export class EventService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<ResponseObject> {
    try {
      const events = await this.prisma.event.findMany({ include: { type: true, address: true } })
      return { success: true, data: events }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  // async findAll(filter?: FilterEventDto): Promise<ResponseObject> {
  //   try {
  //     const events = await this.prisma.event.findMany({
  //       orderBy: {
  //         name: filter?.orderBy,
  //       },
  //       where: {
  //         published: true,
  //         type: {
  //           id: filter?.type,
  //         },
  //         userHasEvents: {
  //           some: {
  //             userId: filter?.organizer,
  //           },
  //         },
  //         startDate: { gte: filter?.startDate },
  //         endDate: { lte: filter?.endDate },
  //       },

  //       include: { type: true, address: true },
  //     })
  //     return { success: true, data: events }
  //   } catch (error) {
  //     return { success: false, message: error.message }
  //   }
  // }

  async findByName(name: string): Promise<ResponseObject> {
    try {
      const event = await this.prisma.event.findFirstOrThrow({ where: { name } })
      return { success: true, data: event }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async findById(id: number): Promise<ResponseObject> {
    try {
      const event = await this.prisma.event.findUnique({ where: { id } })
      return { success: true, data: event }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async create(data: CreateEventDto): Promise<ResponseObject> {
    try {
      const { typeId, addressId, ...new_data } = data
      const event = await this.prisma.event.create({
        data: {
          ...new_data,
          address: { connect: { id: addressId } },
          type: { connect: { id: typeId } },
        },
      })
      return { success: true, data: event }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async updatePublished(id: number): Promise<ResponseObject> {
    try {
      await this.prisma.event.update({
        where: { id },
        data: {
          published: true,
        },
      })
      return { success: true }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async update(id: number, data: UpdateEventDto): Promise<ResponseObject> {
    try {
      const eventUpdated = await this.prisma.event.update({
        where: { id },
        data,
      })
      return { success: true, data: eventUpdated }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
}
