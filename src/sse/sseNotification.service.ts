import { Injectable } from "@nestjs/common"
import { NotificationType, Priority } from "@prisma/client"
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
export class SSENotificationService {
  // private notifications = new Subject<SseNotification | null>()
  // private notificationsAdmin = new Subject<SseNotification | null>()
  // private notificationsOrga = new Subject<SseNotification | null>()

  private notifications = new Subject<SseNotification | null>()
  private notificationsAdmin = new Subject<SseNotification | null>()
  private notificationsOrga = new Subject<SseNotification | null>()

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
}
