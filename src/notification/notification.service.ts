import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { CreateNotificationDto } from "./dto/CreateNotificationDto"
import { Notification, NotificationType, Priority } from "@prisma/client"
import { Observable, Subject } from "rxjs"

// Classe SSE interne typée   // interface à mettre
export class SseNotification {
  type: "notification"
  message: string
  description: string
  notifType: NotificationType
  priority: Priority
  usersId: number[]
  isOpen: boolean
  timestamp: string

  constructor(params: {
    message: string
    description: string
    notifType: NotificationType
    priority: Priority
    usersId: number[]
    timestamp?: string
  }) {
    this.type = "notification"
    this.message = params.message
    this.description = params.description
    this.notifType = params.notifType
    this.priority = params.priority
    this.usersId = params.usersId
    this.isOpen = params.usersId.length > 0 ? false : true
    this.timestamp = params.timestamp ?? new Date().toISOString()
  }
}

@Injectable()
export class NotificationService {
  private notifications = new Subject<SseNotification | null>()
  private notificationsAdmin = new Subject<SseNotification | null>()
  private notificationsOrga = new Subject<SseNotification | null>()

  constructor(private readonly prisma: PrismaService) {}

  // Subject interne qui propulse les notifications dans le flux SSE (observable)

  //  Méthode d'accès au flux observé (côté controller SSE)
  stream(role: "admin" | "user" | "orga" = "user"): Observable<SseNotification | null> {
    return this.getSubject(role).asObservable()
  }

  getSubject(role: "admin" | "user" | "orga") {
    switch (role) {
      case "admin":
        return this.notificationsAdmin
      case "user":
        return this.notifications
      case "orga":
        return this.notificationsOrga
    }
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

  // Création d’une notification + envoi dans le flux SSE
  async create(dto: CreateNotificationDto) {
    const { userId, ...notificationData } = dto

    // Enregistre la notif en base
    const created = await this.prisma.notification.create({
      data: {
        ...notificationData,
        userHasNotifications: {
          create: [
            {
              userId,
              isRead: false,
            },
          ],
        },
      },
    })

    // Envoi dans le flux SSE
    this.notifications.next(
      new SseNotification({
        message: created.name,
        description: created.description,
        notifType: created.type,
        priority: created.priority,
        usersId: [userId],
      }),
    )

    // méthode pour switch pour récupére user + event
    return created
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
