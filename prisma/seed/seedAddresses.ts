import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function seedAddress() {
  await prisma.address.upsert({
    where: { id: 1 },
    update: {},
    create: {
      location: "15 rue de la poste",
      city: "Paris",
      country: "France",
      zipCode: "75000",
    },
  })
  await prisma.address.upsert({
    where: { id: 2 },
    update: {},
    create: {
      location: "15 rue du stade",
      city: "Limoges",
      country: "France",
      zipCode: "87000",
    },
  })
}
