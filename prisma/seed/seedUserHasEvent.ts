import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function seedUserHasEvent() {
  await prisma.userHasEvent.upsert({
    where: { userId_eventId: { userId: 3, eventId: 1 } },
    update: {},
    create: {
      userId: 3,
      eventId: 1,
    },
  })
  await prisma.userHasEvent.upsert({
    where: { userId_eventId: { userId: 4, eventId: 3 } },
    update: {},
    create: {
      userId: 4,
      eventId: 3,
    },
  })
  await prisma.userHasEvent.upsert({
    where: { userId_eventId: { userId: 3, eventId: 2 } },
    update: {},
    create: {
      userId: 3,
      eventId: 2,
    },
  })
}
