import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"

@Injectable()
export class AbilityService {
  constructor(private readonly prisma: PrismaService) {}

  async countByIds(ids: number[]): Promise<{ success: boolean; data?: number }> {
    try {
      const count = await this.prisma.ability.count({ where: { id: { in: ids } } })
      return { success: true, data: count }
    } catch {
      return { success: false }
    }
  }
}
