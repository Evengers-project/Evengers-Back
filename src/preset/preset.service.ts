import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { CreatePresetDto } from "./dto/CreatePresetDto"
import { UpdatePresetDto } from "./dto/UpdatePresetDto"
import { Preset, Prisma } from "@prisma/client"

@Injectable()
export class PresetService {
  constructor(private readonly prisma: PrismaService) {}

  // FIND ONE

  async findAll(): Promise<Preset[]> {
    return this.prisma.preset.findMany({
      include: { type: true, abilities: true },
    })
  }

  async create(dto: CreatePresetDto): Promise<void> {
    await this.prisma.preset.create({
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
  }
  //Ancienne version
  // async update(id: number, dto: UpdatePresetDto): Promise<void> {
  //   // Déstructuration des champs qu’on peut vouloir mettre à jour
  //   const { name, typeId, abilityIds } = dto

  //   // Construction de l’objet data avec spread conditionnel
  //   const data: Prisma.PresetUpdateInput = {
  //     ...(name !== undefined ? { name } : {}),
  //     ...(typeId !== undefined ? { type: { connect: { id: typeId } } } : {}),
  //     ...(abilityIds !== undefined
  //       ? {
  //           abilities: {
  //             deleteMany: {},
  //             create: abilityIds.map((abilityId) => ({
  //               ability: { connect: { id: abilityId } },
  //             })),
  //           },
  //         }
  //       : {}),
  //   }
  //   await this.prisma.preset.update({
  //     where: { id },
  //     data,
  //     include: {
  //       type: true,
  //       abilities: { include: { ability: true } },
  //     },
  //   })
  // }
  async update(id: number, dto: UpdatePresetDto): Promise<void> {
    const data: Prisma.PresetUpdateInput = {}

    if (dto.name !== undefined) {
      data.name = dto.name
    }

    if (dto.typeId !== undefined) {
      data.type = { connect: { id: dto.typeId } }
    }

    if (dto.abilityIds !== undefined) {
      data.abilities = {
        deleteMany: {},
        create: dto.abilityIds.map((id) => ({
          ability: { connect: { id } },
        })),
      }
    }

    await this.prisma.preset.update({
      where: { id },
      data,
      include: {
        type: true,
        abilities: { include: { ability: true } },
      },
    })
  }

  // DELETE
}
