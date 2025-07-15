import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { CreateUserhasEventDto } from "./dto/CreateUserHasEventDto"
import { UserHasEvent } from "@prisma/client"

@Injectable()
export class UserHasEventService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateUserhasEventDto): Promise<void> {
    await this.prisma.userHasEvent.create({ data })
  }

  async findAllByUser(userId: number): Promise<UserHasEvent[]> {
    return this.prisma.userHasEvent.findMany({ where: { userId } })
  }
}
