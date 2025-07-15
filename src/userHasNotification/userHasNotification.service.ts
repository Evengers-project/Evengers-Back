import { Injectable } from "@nestjs/common"
import { UserHasNotification } from "@prisma/client"
import { PrismaService } from "prisma/prisma.service"

@Injectable()
export class UserHasNotificationService {
  constructor(private readonly prisma: PrismaService) {}

  // CREATE

  async findByUserId(userId: number): Promise<Omit<UserHasNotification, "userId" | "notificationId">[]> {
    return this.prisma.userHasNotification.findMany({
      where: { userId },
      include: { notifications: true },
      omit: { userId: true, notificationId: true },
    })
  }

  // UPDATE

  // DELETE
}
