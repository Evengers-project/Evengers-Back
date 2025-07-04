import { Injectable } from "@nestjs/common"
import { CreateEventHasAbilityDto } from "./dto/CreateEventHasAbilityDto"
import { PrismaService } from "prisma/prisma.service"
import { ResponseObject } from "src/user/types"

@Injectable()
export class EventhasabilityService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createEventHasAbilityDto: CreateEventHasAbilityDto): Promise<ResponseObject> {
    try {
      const { eventId, abilityId } = createEventHasAbilityDto
      await this.prisma.eventHasAbility.createMany({
        data: abilityId.map((id) => ({
          eventId,
          abilityId: id,
        })),
        skipDuplicates: true,
      })
      return { success: true, message: "taches ajoutée à l'évènement" }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async remove(abilityId, eventId): Promise<ResponseObject> {
    try {
      await this.prisma.eventHasAbility.delete({
        where: {
          abilityId_eventId: {
            abilityId,
            eventId,
          },
        },
      })
      return { success: true, message: "Ability removed successfully" }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async findAbilitiesExist(abilityIds: number[]): Promise<boolean> {
    const count = await this.prisma.ability.count({
      where: {
        id: { in: abilityIds },
      },
    })
    return count === abilityIds.length
  }

  findOne(id: number) {
    return `This action returns a #${id} eventhasability`
  }

  update(id: number) {
    return `This action updates a #${id} eventhasability`
  }
}
