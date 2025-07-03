import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function seedRoles() {
  await prisma.role.upsert({
    where: { id: 1 },
    update: {},
    create: { name: "VISITOR", level: 10 },
  })
  await prisma.role.upsert({
    where: { id: 2 },
    update: {},
    create: { name: "MEMBER", level: 20 },
  })
  await prisma.role.upsert({
    where: { id: 3 },
    update: {},
    create: { name: "VOLUNTEER", level: 50 },
  })
  await prisma.role.upsert({
    where: { id: 4 },
    update: {},
    create: { name: "ORGANIZER", level: 70 },
  })
  await prisma.role.upsert({
    where: { id: 5 },
    update: {},
    create: { name: "ADMIN", level: 99 },
  })
}
