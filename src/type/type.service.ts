import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { ResponseObject } from "src/user/types"
import { CreateTypeDto } from "./dto/CreateTypeDto"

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

  async create(dto: CreateTypeDto): Promise<ResponseObject> {
    try {
      const type = await this.prisma.type.create({
        data: {
          name: dto.name,
        },
      })
      return { success: true, data: type }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
}
