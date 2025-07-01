import { Controller, Get, HttpException, HttpStatus, Param, ParseIntPipe } from "@nestjs/common"
import { UserhasNotificationService } from "src/userhasnotification/userhasnotification.service"

@Controller("notification")
export class NotificationController {
  constructor(private readonly userHasNotificationService: UserhasNotificationService) {}

  @Get(":id")
  async findById(@Param("id", ParseIntPipe) id: number): Promise<Notification[]> {
    console.log("entree dans function")
    const notifs = await this.userHasNotificationService.findByUserId(id)
    if (!notifs.success) throw new HttpException(`No notif with id ${id}`, HttpStatus.NOT_FOUND)
    return notifs.data
  }
}
