import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function seedUserHasNotification() {
  await prisma.userHasNotification.upsert({
    where: { notificationId_userId: { userId: 1, notificationId: 1 } },
    update: {},
    create: {
      userId: 4,
      notificationId: 1,
      isRead: false,
    },
  })
  await prisma.userHasNotification.upsert({
    where: { notificationId_userId: { userId: 1, notificationId: 2 } },
    update: {},
    create: {
      userId: 4,
      notificationId: 2,
      isRead: true,
    },
  })
  await prisma.userHasNotification.upsert({
    where: { notificationId_userId: { userId: 2, notificationId: 1 } },
    update: {},
    create: {
      userId: 4,
      notificationId: 1,
      isRead: false,
    },
  })
}
