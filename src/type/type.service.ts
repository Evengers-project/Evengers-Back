import { Injectable } from "@nestjs/common"
import { Type } from "@prisma/client"
import { PrismaService } from "prisma/prisma.service"

@Injectable()
export class TypeService {
  constructor(private readonly prisma: PrismaService) {}

  async findOne(id: number): Promise<{ success: boolean; data?: Type }> {
    try {
      const type = await this.prisma.type.findUniqueOrThrow({ where: { id } })
      return { success: true, data: type }
    } catch {
      return { success: false }
    }
  }
}
