import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { ResponseObject } from "src/user/types"
import { createNotificationDto } from "./dto/createNotification.dto"

@Injectable()
export class NotificationService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: createNotificationDto): Promise<ResponseObject> {
    try {
      await this.prisma.notification.create({ data })
      return { success: true, message: "notification crée" }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  async findById(id: number): Promise<ResponseObject> {
    try {
      const notifs = await this.prisma.notification.findMany({ where: { id } })
      return { success: true, data: notifs }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
}
