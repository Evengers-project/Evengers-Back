import { Body, Controller, Delete, Get, Header, Param, ParseIntPipe, Patch, Post, Sse } from "@nestjs/common"
import { CreateNotificationDto } from "./dto/CreateNotificationDto"
import { NotificationService } from "./notification.service"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
import { Notification } from "@prisma/client"
import { interval, map, Observable } from "rxjs"
import { Public } from "src/utils/decorators/auth/public.decorator"

interface MessageEvent {
  data: string
}

@Controller("notification")
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  //si quelqu'un vien sur cette route sa ouvre la connexion et sa envoi en continue le return
  @Public()
  @Get("sse")
  @Sse()
  sse(): Observable<MessageEvent> {
    return this.notificationService.notif.pipe(
      map((data) => ({
        type: "message",
        data,
      })),
    )
    /*interval(1000).pipe(
      map((count) => ({
        data: JSON.stringify({
          message: `Event number ${count}`,
          timestamp: new Date().toISOString(),
        }),
      })),
    )*/
  }

  @RoleLevel(20)
  @Get(":id")
  async findAllById(@Param("id", ParseIntPipe) userId: number): Promise<Notification[]> {
    return this.notificationService.findAllById(userId)
  }

  @RoleLevel(70)
  @Post()
  async create(@Body() body: CreateNotificationDto): Promise<void> {
    await this.notificationService.create(body)
  }

  @RoleLevel(20)
  @Patch(":id")
  async updateStatus(@Param("id", ParseIntPipe) id: number): Promise<void> {
    return this.notificationService.updateStatus(id)
  }

  @RoleLevel(20)
  @Delete()
  async delete(@Body() body: { id: number; userId: number }): Promise<void> {
    return this.notificationService.delete(body.id, body.userId)
  }
}
