import { Injectable } from "@nestjs/common"
import { ResponseObject } from "src/user/types"
import { PrismaService } from "prisma/prisma.service"
import { EventHasAbilityDto } from "./dto/EventHasAbilityDto"

@Injectable()
export class EventhasabilityService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: EventHasAbilityDto): Promise<ResponseObject> {
    try {
      await this.prisma.eventHasAbility.create({
        data: {
          eventId: data.eventId,
          abilityId: data.abilityId,
        },
      })
      return { success: true, message: "Abilities added successfully in event" }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async remove(data: EventHasAbilityDto) {
    try {
      await this.prisma.eventHasAbility.delete({
        where: {
          abilityId_eventId: {
            abilityId: data.abilityId,
            eventId: data.eventId,
          },
        },
      })
      return { success: true, message: "Ability removed successfully" }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
}
