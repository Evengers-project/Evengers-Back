import { PrismaClient } from "@prisma/client"
import * as bcrypt from "bcrypt"

const prisma = new PrismaClient()

export async function seedUsers() {
  await prisma.user.upsert({
    where: { id: 1 },
    update: {},
    create: {
      email: "visiteur@gmail.com",
      password: await bcrypt.hash("AZERTY123", 10),
      roleId: 1,
      status: "PENDING",
    },
  })
  await prisma.user.upsert({
    where: { id: 2 },
    update: {},
    create: {
      email: "membre@gmail.com",
      password: await bcrypt.hash("AZERTY123", 10),
      roleId: 2,
      status: "VALIDATED",
    },
  })
  await prisma.user.upsert({
    where: { id: 3 },
    update: {},
    create: {
      email: "benevole@gmail.com",
      password: await bcrypt.hash("AZERTY123", 10),
      roleId: 4,
      status: "VALIDATED",
    },
  })
  await prisma.user.upsert({
    where: { id: 4 },
    update: {},
    create: {
      email: "organisateur@gmail.com",
      password: await bcrypt.hash("AZERTY123", 10),
      roleId: 5,
      status: "VALIDATED",
    },
  })
<<<<<<< HEAD
}
=======
  await prisma.user.upsert({
    where: { id: 5 },
    update: {},
    create: {
      email: "admin@gmail.com",
      password: await bcrypt.hash("AZERTY123", 10),
      roleId: 5,
      status: "VALIDATED",
    },
  })
}
>>>>>>> develop
