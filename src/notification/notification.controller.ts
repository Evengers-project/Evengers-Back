import { Body, Controller, Get, HttpException, HttpStatus, Param, ParseIntPipe, Post } from "@nestjs/common"
import { UserhasNotificationService } from "src/userhasnotification/userhasnotification.service"
import { createNotificationDto } from "./dto/createNotification.dto"
import { NotificationService } from "./notification.service"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"

@Controller("notification")
export class NotificationController {
  constructor(
    private readonly userHasNotificationService: UserhasNotificationService,
    private readonly notificationService: NotificationService,
  ) {}

  @RoleLevel(70)
  @Post()
  async create(@Body() body: createNotificationDto): Promise<void> {
    await this.notificationService.create(body)
  }

  @RoleLevel(20)
  @Get(":id")
  async findAllByUserId(@Param("id", ParseIntPipe) id: number): Promise<Notification[]> {
    const notifs = await this.userHasNotificationService.findByUserId(id)
    if (!notifs.success) throw new HttpException(`No notif with id ${id}`, HttpStatus.NOT_FOUND)
    return notifs.data
  }
}
