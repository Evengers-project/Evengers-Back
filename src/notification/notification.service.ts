import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { CreateNotificationDto } from "./dto/CreateNotificationDto"

@Injectable()
export class NotificationService {
  constructor(private readonly prisma: PrismaService) {}

  // FIND

  async create(data: CreateNotificationDto): Promise<void> {
    await this.prisma.notification.create({ data })
  }

  // UPDATE

  // DELETE
}
