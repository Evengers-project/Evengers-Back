import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function seedUserHasEventAndAbility() {
  await prisma.userHasEventAndAbility.upsert({
    where: { userId_eventId_abilityId: { abilityId: 2, eventId: 3, userId: 4 } },
    update: {},
    create: {
      availabilityId: 1,
      abilityId: 2,
      eventId: 3,
      userId: 4,
    },
  })
}
