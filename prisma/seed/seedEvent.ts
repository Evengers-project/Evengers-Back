import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()
export async function seedEvents() {
  await prisma.event.upsert({
    where: { id: 1 },
    update: {},
    create: {
      name: "Concert trop bien",
      startDate: new Date("2025-07-01"),
      endDate: new Date("2025-07-01"),
      description: "Super premier évènement !!",
      peopleExpected: 400000,
      eventPicture: "Super image",
      published: true,
      addressId: 1,
      typeId: 1,
    },
  })

  await prisma.event.upsert({
    where: { id: 2 },
    update: {},
    create: {
      name: "Match de foot trop bien",
      startDate: new Date("2025-07-05"),
      endDate: new Date("2025-07-05"),
      description: "Super deuxieme évènement !!",
      peopleExpected: 20000,
      eventPicture: "Super image du 2eme event",
      published: false,
      addressId: 2,
      typeId: 2,
    },
  })
  await prisma.event.upsert({
    where: { id: 3 },
    update: {},
    create: {
      name: "Super évènement artistique",
      startDate: new Date("2025-07-05"),
      endDate: new Date("2025-07-05"),
      description: "Super troisième évènement !!",
      peopleExpected: 20000,
      eventPicture: "Super image du 3eme event",
      published: true,
      addressId: 2,
      typeId: 1,
    },
  })
}