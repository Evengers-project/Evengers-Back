import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function seedAbilities() {
  await prisma.ability.upsert({
    where: { id: 1 },
    update: {},
    create: {
      name: "Arbitre",
    },
  })
  await prisma.ability.upsert({
    where: { id: 2 },
    update: {},
    create: {
      name: "Ramasseur de balles",
    },
  })
  await prisma.ability.upsert({
    where: { id: 3 },
    update: {},
    create: {
      name: "Technicien du son",
    },
  })
  await prisma.ability.upsert({
    where: { id: 4 },
    update: {},
    create: {
      name: "Barman",
    },
  })
  await prisma.ability.upsert({
    where: { id: 5 },
    update: {},
    create: {
      name: "Serveur",
    },
  })
  await prisma.ability.upsert({
    where: { id: 6 },
    update: {},
    create: {
      name: "Videur",
    },
  })
  await prisma.ability.upsert({
    where: { id: 7 },
    update: {},
    create: {
      name: "Animateur",
    },
  })
}