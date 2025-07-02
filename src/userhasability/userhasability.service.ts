import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { ResponseObject } from "src/user/types"
import { CreateUserHasAbilityDto } from "./dto/CreateUserHasAbilityDto"

@Injectable()
export class UserhasabilityService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateUserHasAbilityDto): Promise<ResponseObject> {
    try {
      await this.prisma.userHasAbility.create({
        data,
      })
      return { success: true }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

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

  async updateManyIsChoosenByUser(userId: number, isChoosen: boolean): Promise<ResponseObject> {
    try {
      await this.prisma.userHasAbility.updateMany({
        where: { userId },
        data: { isChoosen },
      })
      return { success: true }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async upsert(data: CreateUserHasAbilityDto): Promise<ResponseObject> {
    try {
      const response = await this.prisma.userHasAbility.upsert({
        where: {
          userId_abilityId: {
            userId: data.userId,
            abilityId: data.abilityId,
          },
        },
        update: {
          isChoosen: data.isChoosen,
        },
        create: {
          userId: data.userId,
          abilityId: data.abilityId,
          averageScore: data.averageScore,
          isChoosen: data.isChoosen,
        },
      })
      return { success: true }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
}
