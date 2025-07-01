import { Injectable } from "@nestjs/common"
import { RemoveEventHasAbilityDto } from "./dto/RemoveEventHasAbilityDto"
import { CreateEventHasAbilityDto } from "./dto/create-eventhasability.dto"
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

  async remove(data: RemoveEventHasAbilityDto): Promise<ResponseObject> {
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

  async findAbilitiesExist(abilityIds: number[]): Promise<boolean> {
    const count = await this.prisma.ability.count({
      where: {
        id: { in: abilityIds },
      },
    })
    return count === abilityIds.length
  }

  findAll() {
    return `This action returns all eventhasability`
  }

  findOne(id: number) {
    return `This action returns a #${id} eventhasability`
  }

  update(id: number) {
    return `This action updates a #${id} eventhasability`
  }
}
