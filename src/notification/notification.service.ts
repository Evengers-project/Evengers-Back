import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { CreateNotificationDto } from "./dto/CreateNotificationDto"
import { Notification } from "@prisma/client"
import { Subject } from "rxjs"

@Injectable()
export class NotificationService {
  constructor(private readonly prisma: PrismaService) {}

  private subject = new Subject<any>()

  get notif() {
    return this.subject.asObservable()
  }

  emit(notif: any) {
    this.subject.next(notif)
  }

  async findAllById(userId: number): Promise<Notification[]> {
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

  async delete(id: number, userId: number): Promise<void> {
    await this.prisma.userHasNotification.delete({
      where: {
        notificationId_userId: {
          notificationId: id,
          userId: userId,
        },
      },
    })
    //onCascade si plus personne n'a la notif alors on l'a supprime
    const notif = await this.prisma.userHasNotification.findFirst({
      where: { notificationId: id },
    })
    if (!notif) await this.prisma.notification.delete({ where: { id } })
  }
}
