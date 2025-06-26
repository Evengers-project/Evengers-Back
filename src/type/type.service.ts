import { Injectable } from "@nestjs/common"
import { Type } from "@prisma/client"
import { PrismaService } from "prisma/prisma.service"
import { ResponseObject } from "src/user/types"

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
}
