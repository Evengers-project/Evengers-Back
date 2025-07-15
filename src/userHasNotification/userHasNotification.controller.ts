import { Controller, Get, Param, ParseIntPipe } from "@nestjs/common"
import { RoleLevel } from "src/utils/decorators/role/role-level.decorator"
import { UserHasNotification } from "@prisma/client"
import { UserHasNotificationService } from "./userHasNotification.service"

@Controller("userhasnotification")
export class UserHasNotificationController {
  constructor(private readonly userHasNotificationService: UserHasNotificationService) {}
  @RoleLevel(20)
  @Get(":id")
  async findAllByUserId(@Param("id", ParseIntPipe) id: number): Promise<Omit<UserHasNotification, "userId" | "notificationId">[]> {
    return this.userHasNotificationService.findByUserId(id)
  }
}
