import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { CreateUserhasEventDto } from "./dto/CreateUserHasEventDto"
import { ResponseObject } from "src/user/types"

@Injectable()
export class UserhaseventService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateUserhasEventDto): Promise<ResponseObject> {
    try {
      await this.prisma.userHasEvent.create({ data })
      return { success: true }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
}
