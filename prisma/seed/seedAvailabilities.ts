import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function seedAvailabilities() {
  await prisma.availability.upsert({
    where: { id: 1 },
    update: {},
    create: {
      startDate: new Date("2025-07-01"),
      endDate: new Date("2025-07-01"),
      associationId: 1,
      userId: 2,
    },
  })

  await prisma.availability.upsert({
    where: { id: 2 },
    update: {},
    create: {
      startDate: new Date("2025-07-05"),
      endDate: new Date("2025-07-05"),
      associationId: 1,
      userId: 2,
    },
  })

  await prisma.availability.upsert({
    where: { id: 3 },
    update: {},
    create: {
      startDate: new Date("2025-07-01"),
      endDate: new Date("2025-07-01"),
      associationId: 1,
      userId: 3,
    },
  })

  await prisma.availability.upsert({
    where: { id: 4 },
    update: {},
    create: {
      startDate: new Date("2025-07-05"),
      endDate: new Date("2025-07-05"),
      associationId: 1,
      userId: 4,
    },
  })
}
