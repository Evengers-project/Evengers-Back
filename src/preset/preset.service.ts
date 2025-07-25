import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { CreatePresetDto } from "./dto/CreatePresetDto"
import { UpdatePresetDto } from "./dto/UpdatePresetDto"
import { Ability, Preset, Prisma, Type } from "@prisma/client"

@Injectable()
export class PresetService {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: number): Promise<Preset> {
    return this.prisma.preset.findUniqueOrThrow({ where: { id } })
  }

  async findAll(): Promise<Preset[]> {
    return this.prisma.preset.findMany({
      include: { type: true, abilities: true },
    })
  }

  async findOneWithAbilities(id: number): Promise<Preset & { type: Type; abilities: Ability[] }> {
    const { abilities, ...preset } = await this.prisma.preset.findUniqueOrThrow({
      where: { id },
      include: {
        type: true,
        abilities: {
          include: { ability: true },
        },
      },
    })

    return {
      ...preset,
      abilities: abilities.map((presetHasAbility) => presetHasAbility.ability),
    }
  }

  async findByType(typeId: number): Promise<Preset[]> {
    return this.prisma.preset.findMany({ where: { typeId: typeId } })
  }

  async create(dto: CreatePresetDto): Promise<void> {
    await this.prisma.preset.create({
      data: {
        name: dto.name,
        type: { connect: { id: dto.typeId } },
        abilities: {
          create: dto.abilityIds.map((abilityIds) => ({
            ability: { connect: { id: abilityIds } },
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
  async update(id: number, dto: UpdatePresetDto): Promise<void> {
    // Déstructuration des champs qu’on peut vouloir mettre à jour
    const { name, typeId, abilityIds } = dto

    // Construction de l’objet data avec spread conditionnel
    const data: Prisma.PresetUpdateInput = {
      //équivalent à if(name,typeId,ability === condition) => else {}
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
