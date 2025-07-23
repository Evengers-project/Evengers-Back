import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { UpdateEventDto, UpdateEventFormDto } from "./dto.ts/UpdateEventDto"
import { FilterEventDto } from "./dto.ts/FilterEventDto"
import { Ability, Event } from "@prisma/client"
import { CreateEventServiceDto } from "src/address/dto/CreateEventServiceDto"

@Injectable()
export class EventService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(filter?: FilterEventDto): Promise<Event[]> {
    return this.prisma.event.findMany({
      orderBy: {
        name: filter?.orderBy,
      },
      where: {
        published: true,
        typeId: filter?.type,
        startDate: { gte: filter?.startDate },
        endDate: { lte: filter?.endDate },
        userHasEvents: {
          some: { userId: filter?.organizer },
        },
      },
      include: { type: true, address: true },
    })
  }

  async findByName(name: string): Promise<Event> {
    return this.prisma.event.findFirstOrThrow({ where: { name } })
  }

  async findById(id: number): Promise<Event> {
    return this.prisma.event.findUniqueOrThrow({
      where: { id },
      include: {
        type: true,
        address: true,
        userHasEvents: {
          where: { eventId: id },
          include: {
            user: {
              include: { profile: true },
            },
          },
        },
      },
    })
  }

  async findAssignmentById(eventId: number): Promise<{
    abilities: Ability[]
    assignments: { ability_id: number; users: { userId: number; availabilityId: number; firstname?: string; lastname?: string }[] }[]
  }> {
    // On récupère toutes les abilityIds liées à l'événement
    const eventHasAbilities = await this.prisma.eventHasAbility.findMany({
      where: { eventId },
      include: { ability: true },
    })
    // On récupère tous les users assignés pour cet event
    const userAbilities = await this.prisma.userHasEventAndAbility.findMany({
      where: { eventId },
      select: {
        userId: true,
        abilityId: true,
        availabilityId: true,
        user: {
          select: {
            profile: {
              select: {
                firstname: true,
                lastname: true,
              },
            },
          },
        },
      },
    })
    // Regroupement par abilityId
    const groupedAssignmentsByAbility: Record<
      number,
      { ability_id: number; users: { userId: number; availabilityId: number; firstname?: string; lastname?: string }[] }
    > = {}

    userAbilities.forEach((ua) => {
      const abilityId = ua.abilityId
      if (!groupedAssignmentsByAbility[abilityId]) {
        groupedAssignmentsByAbility[abilityId] = { ability_id: abilityId, users: [] }
      }
      groupedAssignmentsByAbility[abilityId].users.push({
        userId: ua.userId,
        availabilityId: ua.availabilityId,
        firstname: ua.user.profile?.firstname,
        lastname: ua.user.profile?.lastname,
      })
    })

    const abilities = eventHasAbilities.map((e) => e.ability)

    return { abilities, assignments: Object.values(groupedAssignmentsByAbility) }
  }

  async findByRegistered(userId: number): Promise<Event[]> {
    return this.prisma.event.findMany({
      where: {
        userHasEventAndAbilities: {
          some: { userId: userId },
        },
      },
      include: {
        type: true,
        address: true,
        userHasEventAndAbilities: {
          include: {
            user: true,
          },
        },
      },
    })
  }

  async create(data: CreateEventServiceDto): Promise<Event> {
    const { typeId, addressId, ...new_data } = data
    const event = await this.prisma.event.create({
      data: {
        ...new_data,
        address: { connect: { id: addressId } },
        type: { connect: { id: typeId } },
      },
    })
    return event
  }

  async update(id: number, data: UpdateEventFormDto): Promise<void> {
    await this.prisma.event.update({
      where: { id },
      data: {
        name: data.name,
        type: { connect: { id: Number(data.typeId) } },
        address: { connect: { id: Number(data.addressId) } },
        startDate: new Date(data.startDate),
        endDate: new Date(data.endDate),
        peopleExpected: Number(data.peopleExpected),
        description: data.description,
        eventPicture: data.eventPicture,
      },
    })
  }

  async updatePublished(id: number): Promise<void> {
    await this.prisma.event.update({
      where: { id },
      data: {
        published: true,
      },
    })
  }

  // DELETE
}
