import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function seedPresets() {
  await prisma.preset.upsert({
    where: { id: 1 },
    update: {},
    create: {
      name: "Soirée Rock",
      type: { connect: { id: 1 } },
      abilities: {
        create: [{ ability: { connect: { id: 1 } } }, { ability: { connect: { id: 2 } } }],
      },
    },
  })

  await prisma.preset.upsert({
    where: { id: 2 },
    update: {},
    create: {
      name: "Chill Acoustique",
      type: { connect: { id: 1 } },
      abilities: {
        create: [{ ability: { connect: { id: 3 } } }],
      },
    },
  })
}
