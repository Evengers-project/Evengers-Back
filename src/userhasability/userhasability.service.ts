import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { ResponseObject } from "src/user/types"

@Injectable()
export class UserhasabilityService {
  constructor(private readonly prisma: PrismaService) {}

  async findByUserId(userId: number, isChoosenAbility?: boolean): Promise<ResponseObject> {
    try {
      const abilities = await this.prisma.userHasAbility.findMany({
        where: { userId, isChoosen: isChoosenAbility },
        include: { ability: true },
        omit: { userId: true, abilityId: true, isChoosen: true },
      })
      return { success: true, data: abilities }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async findAverageScoreByAbilityByUserId(userId: number, abilityId: number): Promise<ResponseObject> {
    try {
      const abilities = await this.prisma.userHasAbility.findUnique({
        where: {
          userId_abilityId: {
            userId,
            abilityId,
          },
        },
        select: { userId: true, abilityId: true, averageScore: true },
      })
      return { success: true, data: abilities }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async findAllAbilitiesWithAverageScore(userId: number): Promise<ResponseObject> {
    try {
      const allAbilities = await this.prisma.ability.findMany()
      const abilities = await this.prisma.userHasAbility.findMany({
        where: { userId },
        //select: { userId: true, abilityId: true, averageScore: true },
      })
      return { success: true, data: abilities }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  // async updateIsChoosen(userId: number, abilityId: number): Promise<ResponseObject> {
  //   try {
  //     const ability = await this.prisma.userHasAbility.findUnique({
  //       where: {
  //         userId_abilityId: {
  //           userId,
  //           abilityId,
  //         },
  //       },
  //       select: {
  //         isChoosen: true,
  //       },
  //     })
  //     if (!ability) {
  //       return { success: false, message: "Relation introuvable" }
  //     }

  //     const updateAbility = await this.prisma.userHasAbility.update({
  //       where: {
  //         userId_abilityId: {
  //           userId,
  //           abilityId,
  //         },
  //       },
  //       data: {
  //         isChoosen: true,
  //       },
  //     })
  //     return { success: true }
  //   } catch (error) {
  //     return { success: false, message: error.message }
  //   }
  // }
}
