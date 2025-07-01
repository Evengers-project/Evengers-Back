import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { ResponseObject } from "src/user/types"

@Injectable()
export class UserhasNotificationService {
  constructor(private readonly prisma: PrismaService) {}

  async findByUserId(userId: number): Promise<ResponseObject> {
    try {
      const notifs = await this.prisma.userHasNotification.findMany({
        where: { userId },
        include: { notifications: true },
        omit: { userId: true, notificationId: true },
      })
      return { success: true, data: notifs }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }
}
