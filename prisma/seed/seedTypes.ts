import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function seedTypes() {
  await prisma.type.upsert({
    where: { id: 1 },
    update: {},
    create: { name: "Concert" },
  })
  await prisma.type.upsert({
    where: { id: 2 },
    update: {},
    create: { name: "Match de foot" },
  })
}