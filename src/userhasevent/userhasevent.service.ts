import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { CreateUserhasEventDto } from "./dto/CreateUserHasEventDto"
import { ResponseObject } from "src/user/types"

@Injectable()
export class UserHasEventService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateUserhasEventDto): Promise<ResponseObject> {
    try {
      await this.prisma.userHasEvent.create({ data })
      return { success: true }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async findAllByUser(userId: number): Promise<ResponseObject> {
    try {
      const userHasEvent = await this.prisma.userHasEvent.findMany({ where: { userId } })
      return { success: true, data: userHasEvent }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
}
