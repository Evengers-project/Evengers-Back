import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { CreateNotificationDto } from "./dto/CreateNotificationDto"
import { Notification } from "@prisma/client"

@Injectable()
export class NotificationService {
  constructor(private readonly prisma: PrismaService) {}

  async find(userId: number): Promise<Notification[]> {
    return this.prisma.notification.findMany({
      where: {
        userHasNotifications: {
          some: { userId: userId },
        },
      },
      include: { userHasNotifications: { where: { userId } } },
    })
  }

  async create(data: CreateNotificationDto): Promise<void> {
    await this.prisma.notification.create({ data })
  }

  async updateStatus(id: number): Promise<void> {
    const notif = await this.prisma.userHasNotification.findFirst({ where: { notificationId: id } })
    if (notif) {
      await this.prisma.userHasNotification.update({
        where: {
          notificationId_userId: {
            notificationId: notif.notificationId,
            userId: notif.userId,
          },
        },
        data: { isRead: !notif.isRead },
      })
    }
  }

  // DELETE
}
