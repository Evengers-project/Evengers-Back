import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { CreateOrUpdateAbilityDto } from "./dto/CreateOrUpdateAbilityDto"
import { Ability } from "@prisma/client"

@Injectable()
export class AbilityService {
  constructor(private readonly prisma: PrismaService) {}

  async find(id: number): Promise<Ability> {
    return this.prisma.ability.findUniqueOrThrow({ where: { id } })
  }

  async findAll(): Promise<Ability[]> {
    return this.prisma.ability.findMany()
  }

  async countByIds(ids: number[]): Promise<number> {
    return this.prisma.ability.count({ where: { id: { in: ids } } })
  }

  async findAllAbilitiesWithAverageScoreByUserId(
    userId: number,
  ): Promise<{ averageScore: number; users: undefined; id: number; name: string; createdAt: Date; updatedAt: Date }[]> {
    const allAbilitiesWithScore = await this.prisma.ability.findMany({
      include: {
        users: {
          where: { userId },
        },
      },
    })

    const abilitiesWithScore = allAbilitiesWithScore.map((ability) => ({
      ...ability,
      averageScore: ability.users.length > 0 ? Number(ability.users[0].averageScore) : 0,
      users: undefined, // enlève la propriété users
    }))

    return abilitiesWithScore
  }

  async create(data: CreateOrUpdateAbilityDto): Promise<void> {
    await this.prisma.ability.create({ data })
  }

  async update(id: number, data: CreateOrUpdateAbilityDto): Promise<void> {
    await this.prisma.ability.update({ where: { id }, data })
  }

  async findAbilitiesByPresetId(presetId: number): Promise<Ability[]> {
    await this.prisma.preset.findUniqueOrThrow({
      where: { id: presetId },
    })
    return await this.prisma.ability.findMany({
      where: {
        presets: {
          some: {
            presetId: presetId,
          },
        },
      },
    })
  }
}
