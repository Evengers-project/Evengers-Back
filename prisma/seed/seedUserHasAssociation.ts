import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function seedUserHasAssociation() {
  await prisma.userHasAssociation.upsert({
    where: { userId_associationId: { userId: 2, associationId: 1 } },
    update: {},
    create: {
      userId: 2,
      associationId: 1,
    },
  })
  await prisma.userHasAssociation.upsert({
    where: { userId_associationId: { userId: 3, associationId: 2 } },
    update: {},
    create: {
      userId: 3,
      associationId: 2,
    },
  })
  await prisma.userHasAssociation.upsert({
    where: { userId_associationId: { userId: 4, associationId: 2 } },
    update: {},
    create: {
      userId: 4,
      associationId: 2,
    },
  })
}
