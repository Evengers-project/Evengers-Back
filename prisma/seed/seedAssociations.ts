import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function seedAssociation() {
  await prisma.association.upsert({
    where: { id: 1 },
    update: {},
    create: {
      name: "WeeZevent",
      foundingDate: new Date("2000-01-01"),
      email: "weezevent@gmail.com",
      phone: "+33789548263",
      description: "coucou asso WeeZevent",
      status: "ACTIVE",
      addressId: 1,
    },
  })

  await prisma.association.upsert({
    where: { id: 2 },
    update: {},
    create: {
      name: "MyEvent",
      foundingDate: new Date("2001-02-03"),
      email: "myevent@gmail.com",
      phone: "+33789548263",
      description: "coucou asso MyEvent",
      status: "ACTIVE",
      addressId: 2,
    },
  })
}