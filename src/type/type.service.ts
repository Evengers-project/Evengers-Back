import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { ResponseObject } from "src/user/types"
import { CreateOrUpdateTypeDto } from "./dto/CreateOrUpdateTypeDto"

@Injectable()
export class TypeService {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: number): Promise<ResponseObject> {
    try {
      const type = await this.prisma.type.findUniqueOrThrow({ where: { id } })
      return { success: true, data: type }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async findAll(): Promise<ResponseObject> {
    try {
      const types = await this.prisma.type.findMany()
      return { success: true, data: types }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async create(data: CreateOrUpdateTypeDto): Promise<ResponseObject> {
    try {
      await this.prisma.type.create({ data })
      return { success: true, message: "Type crée" }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async update(id: number, data: CreateOrUpdateTypeDto): Promise<ResponseObject> {
    try {
      const type = await this.prisma.type.update({ where: { id }, data })
      return { success: true, data: type }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
}
