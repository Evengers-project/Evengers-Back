import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { UserHasEventAndAbility } from "@prisma/client"
import { CreateUserHasEventAndAbilityDto } from "./dto/CreateUserHasEventAndAbilityDto"

@Injectable()
export class UserHasEventAndAbilityService {
  constructor(private readonly prisma: PrismaService) {}

  async findScoreByUserAndAbility(userId: number, abilityId: number): Promise<number> {
    const scores = await this.prisma.userHasEventAndAbility.findMany({
      where: {
        userId: userId,
        abilityId: abilityId,
      },
      select: {
        score: true,
      },
    })

    if (scores.length === 0) {
      return 0 // Aucun score => moyenne = 0
    }

    const scoreMap: Record<string, number> = {
      ZERO: 0,
      ONE: 1,
      TWO: 2,
      THREE: 3,
      FOUR: 4,
      FIVE: 5,
    }
    const total = scores.reduce((sum, record) => sum + scoreMap[record.score], 0)
    const average = total / scores.length
    return average
  }

  async create(eventId: number, data: CreateUserHasEventAndAbilityDto): Promise<void> {
    const { assignments } = data

    await this.prisma.userHasEventAndAbility.createMany({
      data: assignments.map(({ userId, abilityId, availabilityId }) => ({
        eventId,
        userId,
        abilityId,
        availabilityId,
      })),
      skipDuplicates: true,
    })
  }

  async findAllbyId(userId: number): Promise<UserHasEventAndAbility[]> {
    return this.prisma.userHasEventAndAbility.findMany({ where: { userId } })
  }

  async delete(eventId: number): Promise<void> {
    await this.prisma.userHasEventAndAbility.deleteMany({
      where: { eventId },
    })
  }
}
