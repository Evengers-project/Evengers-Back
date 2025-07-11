import { Body, Controller, Post } from "@nestjs/common"
import { CreateNotificationDto } from "./dto/CreateNotificationDto"
import { NotificationService } from "./notification.service"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"

@Controller("notification")
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  // FIND

  @RoleLevel(70)
  @Post()
  async create(@Body() body: CreateNotificationDto): Promise<void> {
    await this.notificationService.create(body)
  }

  //UPDATE

  //DELETE
}
