import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { ResponseObject } from "src/user/types"
import { CreateUserHasEventAndAbilityDto } from "./dto/CreateUserHasEventAndAbilityDto"

@Injectable()
export class UserHasEventAndAbilityService {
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

  async create(data: CreateUserHasEventAndAbilityDto): Promise<ResponseObject> {
    try {
      const { eventId, assignments } = data

      // Vérifier que chaque userId n'apparait qu'une seule fois pour cet event
      const userIds = assignments.map((a) => a.userId)
      const uniqueUserIds = new Set(userIds)
      if (uniqueUserIds.size !== userIds.length) {
        return { success: false, message: "Un utilisateur ne peut pas être assigné plusieurs fois au même événement" }
      }

      // Vérifier que seul un userId soit affecté à un abilityId
      const abilityIds = assignments.map((a) => a.abilityId)
      const uniqueAbilityIds = new Set(abilityIds)
      if (uniqueAbilityIds.size !== abilityIds.length) {
        return { success: false, message: "Une tâche ne peut pas être assignée à plusieurs utilisateurs dans le même événement" }
      }

      await this.prisma.userHasEventAndAbility.createMany({
        data: assignments.map(({ userId, abilityId, availabilityId }) => ({
          eventId,
          userId,
          abilityId,
          availabilityId,
        })),
        skipDuplicates: true,
      })
      return { success: true, message: "User added successfully" }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async findAllbyId(userId: number): Promise<ResponseObject> {
    try {
      const userHasEventAndAbility = await this.prisma.userHasEventAndAbility.findMany({ where: { userId } })
      return { success: true, data: userHasEventAndAbility }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async remove() {
    // try {
    //   await this.prisma.userHasEventAndAbility.delete({
    //     where: {
    //       userId_eventId_abilityId: {
    //         userId: data.userId,
    //         eventId: data.eventId,
    //         abilityId: data.abilityId,
    //       },
    //     },
    //   })
    //   return { success: true, message: "User deleted successfully" }
    // } catch(error) {
    //   return { success: false, message: error.message }
    // }
  }
}
