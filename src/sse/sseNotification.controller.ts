import { Controller, Get, Sse } from "@nestjs/common"
import { Observable, filter, interval, map, merge, startWith } from "rxjs"
import { Public } from "src/utils/decorators/auth/public.decorator"
import { SseNotification, SSENotificationService } from "./sseNotification.service"

interface MessageEvent {
  data: string
}

@Controller("events")
export class SseNotificationController {
  constructor(private readonly notificationService: SSENotificationService) {}

  @Public()
  @Get("stream")
  @Sse() // utilisation pour flux sse et non un get normal
  sse(): Observable<MessageEvent> {
    // Flux de ping 20s - test
    const pingStream = interval(20000).pipe(
      startWith(0), // permet d’émettre dès la connexion
      map((count) => ({
        data: JSON.stringify({
          type: "pingStream",
          message: `Event number ${count}`,
          timestamp: new Date().toISOString(),
        }),
      })),
    )

    // ajout authentif + filtre en back

    const role = "admin" // from authMiddleware
    // Flux des notifications depuis le service
    const notificationStream = this.notificationService.stream(role).pipe(
      filter((notif: SseNotification): notif is SseNotification => {
        return this.checkAuth(notif) !== null
      }),
      map((notif) => ({
        data: JSON.stringify(notif),
      })),
    )

    // On merge les deux flux
    return merge(pingStream, notificationStream)
    //return merge(notificationStream)
  }

  checkAuth(notif: SseNotification) {
    if (notif.isOpen) return notif

    const userId = 4

    if (notif.usersId.includes(userId)) return notif

    return null
  }
}
