import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from "@nestjs/common"
import { CreateNotificationDto } from "./dto/CreateNotificationDto"
import { NotificationService } from "./notification.service"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
import { Notification } from "@prisma/client"
import { Public } from "src/utils/decorators/auth/public.decorator"

@Controller("notification")
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @RoleLevel(20)
  @Get(":id")
  async findAllById(@Param("id", ParseIntPipe) userId: number): Promise<Notification[]> {
    return this.notificationService.findAllById(userId)
  }

  @Public()
  //@RoleLevel(70)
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
