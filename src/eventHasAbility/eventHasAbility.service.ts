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

  async create(eventId: number, createEventHasAbilityDto: CreateEventHasAbilityDto): Promise<void> {
    const { abilityIds } = createEventHasAbilityDto
    await this.prisma.eventHasAbility.createMany({
      data: abilityIds.map((id) => ({
        eventId,
        abilityId: id,
      })),
      skipDuplicates: true,
    })
  }

  async delete(eventId: number): Promise<void> {
    await this.prisma.eventHasAbility.deleteMany({
      where: { eventId },
    })
  }
}
