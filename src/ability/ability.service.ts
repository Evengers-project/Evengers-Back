import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { ResponseObject } from "src/user/types"
import { CreateAbilityDto } from "./dto/CreateAbilityDto"

@Injectable()
export class AbilityService {
  constructor(private readonly prisma: PrismaService) {}

  async find(id: number): Promise<ResponseObject> {
    try {
      const ability = await this.prisma.ability.findUnique({ where: { id } })
      return { success: true, data: ability }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async findAll(): Promise<ResponseObject> {
    try {
      const ability = await this.prisma.ability.findMany()
      return { success: true, data: ability }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async countByIds(ids: number[]): Promise<ResponseObject> {
    try {
      const count = await this.prisma.ability.count({ where: { id: { in: ids } } })
      return { success: true, data: count }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async create(data: CreateAbilityDto): Promise<ResponseObject> {
    try {
      await this.prisma.ability.create({ data })
      return { success: true, message: "tâche créer" }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async update(id: number, data: CreateAbilityDto): Promise<ResponseObject> {
    try {
      await this.prisma.ability.update({ where: { id }, data })
      return { success: true, message: "tâche modifiée" }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
}
