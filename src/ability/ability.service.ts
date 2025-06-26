import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { ResponseObject } from "src/user/types"

@Injectable()
export class AbilityService {
  constructor(private readonly prisma: PrismaService) {}

  async countByIds(ids: number[]): Promise<ResponseObject> {
    try {
      const count = await this.prisma.ability.count({ where: { id: { in: ids } } })
      return { success: true, data: count }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
}
