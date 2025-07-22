import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function seedProfiles() {
  await prisma.profile.upsert({
    where: { id: 1 },
    update: {},
    create: {
      firstname: "Jean",
      lastname: "Michel",
      birthdate: new Date("1998-01-01"),
      phone: "1234567890",
      addressId: 1,
      userId: 1,
    },
  })
  await prisma.profile.upsert({
    where: { id: 2 },
    update: {},
    create: {
      firstname: "Sarah",
      lastname: "Smith",
      birthdate: new Date("2000-01-01"),
      phone: "1234567890",
      addressId: 2,
      userId: 2,
    },
  })
  await prisma.profile.upsert({
    where: { id: 3 },
    update: {},
    create: {
      firstname: "Patrick",
      lastname: "Sébastien",
      birthdate: new Date("2000-01-01"),
      phone: "1234567890",
      addressId: 1,
      userId: 3,
    },
  })
  await prisma.profile.upsert({
    where: { id: 4 },
    update: {},
    create: {
      firstname: "John",
      lastname: "Doe",
      birthdate: new Date("2000-01-31"),
      phone: "1234567890",
      addressId: 2,
      userId: 4,
    },
  })
  await prisma.profile.upsert({
    where: { id: 5 },
    update: {},
    create: {
      firstname: "Admin",
      lastname: "Admin",
      birthdate: new Date("2000-01-31"),
      phone: "1234567890",
      addressId: 2,
      userId: 5,
    },
  })
}
