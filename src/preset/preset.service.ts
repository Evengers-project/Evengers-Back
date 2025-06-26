import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { ResponseObject } from "src/user/types"

@Injectable()
export class PresetService {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: { name: string; typeId: number; abilityIds: number[] }): Promise<ResponseObject> {
    try {
      const preset = await this.prisma.preset.create({
        data: {
          name: data.name,
          type: { connect: { id: data.typeId } },
          abilities: {
            create: data.abilityIds.map((abilityId) => ({
              ability: { connect: { id: abilityId } },
            })),
          },
        },
        include: {
          type: true,
          abilities: {
            include: { ability: true },
          },
        },
      })
      return { success: true, data: preset }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
  async findAll(): Promise<ResponseObject> {
    try {
      const preset = await this.prisma.preset.findMany({
        include: { type: true, abilities: true },
      })
      return { success: true, data: preset }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
}
