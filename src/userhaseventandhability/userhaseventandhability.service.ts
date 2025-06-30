import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { ResponseObject } from "src/user/types"

@Injectable()
export class UserhaseventandhabilityService {
  constructor(private readonly prisma: PrismaService) {}

  async findScoreByUserAndAbility(userId: number, abilityId: number): Promise<ResponseObject> {
    try {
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
        return { success: true, data: 0 } // Aucun score => moyenne = 0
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

      return { success: true, data: average }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
}
