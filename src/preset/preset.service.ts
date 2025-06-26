import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { ResponseObject } from "src/user/types"
import { CreatePresetDto } from "./dto/CreatePresetDto"
import { Prisma } from "@prisma/client"

@Injectable()
export class PresetService {
  constructor(private readonly prisma: PrismaService) {}
  async create(dto: CreatePresetDto): Promise<ResponseObject> {
    try {
      const preset = await this.prisma.preset.create({
        data: {
          name: dto.name,
          type: { connect: { id: dto.typeId } },
          abilities: {
            create: dto.abilityIds.map((abilityId) => ({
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
      // Gestion de la contrainte unique sur name
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
        return { success: false, message: "PRESET_NAME_UNIQUE" }
      }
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
