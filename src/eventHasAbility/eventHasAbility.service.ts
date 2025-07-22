import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { CreateEventHasAbilityDto } from "./dto/CreateEventHasAbilityDto"

@Injectable()
export class EventHasAbilityService {
  constructor(private readonly prisma: PrismaService) {}

  async findAbilitiesExist(abilityIds: number[]): Promise<boolean> {
    const count = await this.prisma.ability.count({
      where: {
        id: { in: abilityIds },
      },
    })
    return count === abilityIds.length
  }

  async create(createEventHasAbilityDto: CreateEventHasAbilityDto): Promise<void> {
    const { eventId, abilityId } = createEventHasAbilityDto
    await this.prisma.eventHasAbility.createMany({
      data: abilityId.map((id) => ({
        eventId,
        abilityId: id,
      })),
      skipDuplicates: true,
    })
  }

  async update(createEventHasAbilityDto: CreateEventHasAbilityDto): Promise<void> {
    const { eventId, abilityId } = createEventHasAbilityDto
    // On récupére les abilityId existants pour cet event
    const existing = await this.prisma.eventHasAbility.findMany({
      where: { eventId },
      select: { abilityId: true },
    })

    const existingIds = existing.map((e) => e.abilityId).sort((a, b) => a - b)
    const incomingIds = [...abilityId].sort((a, b) => a - b)

    //On compare les 2 tableaux (longueur et présence des abilityId)
    const isEqual = existingIds.length === incomingIds.length && existingIds.every((id, index) => id === incomingIds[index])

    // Si pas de changement
    if (isEqual) {
      return
    }

    // Sionon on supprime les anciennes valeurs et on recrée avec les nouvelles
    await this.prisma.$transaction([
      this.prisma.eventHasAbility.deleteMany({
        where: { eventId },
      }),
      this.prisma.eventHasAbility.createMany({
        data: abilityId.map((id) => ({
          eventId,
          abilityId: id,
        })),
        skipDuplicates: true,
      }),
    ])
  }

  // DELETE
}
