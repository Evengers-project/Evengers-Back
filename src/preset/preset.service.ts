import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { ResponseObject } from "src/user/types"
import { CreatePresetDto } from "./dto/CreatePresetDto"
import { UpdatePresetDto } from "./dto/UpdatePresetDto"
import { Prisma } from "@prisma/client"

@Injectable()
export class PresetService {
  constructor(private readonly prisma: PrismaService) {}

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
      return { success: false, message: error.message }
    }
  }

  async update(id: number, dto: UpdatePresetDto): Promise<ResponseObject> {
    try {
      // Déstructuration des champs qu’on peut vouloir mettre à jour
      const { name, typeId, abilityIds } = dto

      // Construction de l’objet data avec spread conditionnel
      const data: Prisma.PresetUpdateInput = {
        ...(name !== undefined ? { name } : {}),
        ...(typeId !== undefined ? { type: { connect: { id: typeId } } } : {}),
        ...(abilityIds !== undefined
          ? {
              abilities: {
                deleteMany: {},
                create: abilityIds.map((abilityId) => ({
                  ability: { connect: { id: abilityId } },
                })),
              },
            }
          : {}),
      }
      const preset = await this.prisma.preset.update({
        where: { id },
        data,
        include: {
          type: true,
          abilities: { include: { ability: true } },
        },
      })
      return { success: true, data: preset }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
}
