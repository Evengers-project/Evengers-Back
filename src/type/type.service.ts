import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { CreateRoleDto } from "src/role/dto/CreateRoleDto"
import { ResponseObject } from "src/user/types"
import { CreateTypeDto } from "./dto/CreateType.dto"
import { Prisma } from "@prisma/client"

@Injectable()
export class TypeService {
  constructor(private readonly prisma: PrismaService) {}

  async findOne(id: number): Promise<ResponseObject> {
    try {
      const type = await this.prisma.type.findUniqueOrThrow({ where: { id } })
      return { success: true, data: type }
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
      // Prisma unique constraint error code
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
        return { success: false, message: "TYPE_NAME_UNIQUE" }
      }
      return { success: false, message: error.message }
    }
  }
  async findAll(): Promise<ResponseObject> {
    try {
      const type = await this.prisma.type.findMany()
      return { success: true, data: type }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
}
