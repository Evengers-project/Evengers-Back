import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { UserHasAbility } from "@prisma/client"
import { CreateUserHasAbilityDto } from "./dto/CreateUserHasAbilityDto"

@Injectable()
export class UserHasAbilityService {
  constructor(private readonly prisma: PrismaService) {}

  async findByUserId(userId: number, isChoosenAbility?: boolean): Promise<Omit<UserHasAbility, "userId" | "abilityId" | "isChoosen">[]> {
    return this.prisma.userHasAbility.findMany({
      where: { userId, isChoosen: isChoosenAbility },
      include: { ability: true },
      omit: { userId: true, abilityId: true, isChoosen: true },
    })
  }

  async findAverageScoreByAbilityByUserId(
    userId: number,
    abilityId: number,
  ): Promise<Pick<UserHasAbility, "userId" | "abilityId" | "averageScore"> | null> {
    return this.prisma.userHasAbility.findUnique({
      where: {
        userId_abilityId: {
          userId,
          abilityId,
        },
      },
      select: { userId: true, abilityId: true, averageScore: true },
    })
  }

  async create(data: CreateUserHasAbilityDto): Promise<void> {
    await this.prisma.userHasAbility.create({
      data,
    })
  }

  async updateManyIsChoosenByUser(userId: number, isChoosen: boolean): Promise<void> {
    await this.prisma.userHasAbility.updateMany({
      where: { userId },
      data: { isChoosen },
    })
  }

  async upsert(data: CreateUserHasAbilityDto): Promise<void> {
    await this.prisma.userHasAbility.upsert({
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
  }

  async findGlobalScoreByUserId(userId: number): Promise<number> {
    const result = await this.prisma.userHasAbility.aggregate({
      _avg: {
        averageScore: true,
      },
      where: {
        userId,
      },
    })
    return result._avg.averageScore !== null ? Number(result._avg.averageScore) : 0
  }

  // DELETE
}
