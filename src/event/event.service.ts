import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { ResponseObject } from "src/user/types"

@Injectable()
export class EventService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<ResponseObject> {
    try {
      const events = await this.prisma.event.findMany()
      return { success: true, data: events }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
}
